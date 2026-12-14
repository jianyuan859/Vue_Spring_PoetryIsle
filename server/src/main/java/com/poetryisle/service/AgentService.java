package com.poetryisle.service;

import com.poetryisle.ai.LlmClient;
import com.poetryisle.common.BizException;
import com.poetryisle.entity.AgentState;
import com.poetryisle.entity.ChatLog;
import com.poetryisle.mapper.AgentStateMapper;
import com.poetryisle.mapper.ChatLogMapper;
import com.poetryisle.vo.AgentStateVO;
import com.poetryisle.vo.ChatReplyVO;
import com.poetryisle.vo.PostVO;
import com.poetryisle.vo.SearchHitVO;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * 诗诗：陪伴式虚拟智能体。
 * 心情由"当日在线时长"驱动；对话优先走大模型，未配置 key 时用本地规则应答；
 * 具备站内检索能力：识别查询意图 -> 调用 SearchService -> 把结果交给模型组织语言。
 */
@Service
public class AgentService {

    private static final String[] SEARCH_HINTS = {
            "帮我搜", "搜一下", "搜搜", "搜索", "找一下", "找找", "查找", "检索", "有没有", "推荐", "关于",
            "看看", "想读", "想看看", "查一下", "站内有"
    };

    /** 提取检索词时需要剔除的口语虚词，长词在前，避免被短词截断 */
    private static final String[] QUERY_NOISE = {
            "帮我", "给我", "请", "麻烦", "有没有", "推荐", "关于", "有关", "相关", "站内", "平台", "网站",
            "一首", "一篇", "几首", "几篇", "作品", "诗词", "诗歌", "诗", "故事", "文章", "内容", "东西",
            "一下", "看看", "想看", "想读", "找", "搜", "查", "看", "读", "想", "要", "写",
            "吗", "呢", "吧", "啊", "呀", "哦", "的", "了", "地", "得", "请", "我", "你", "里", "中"
    };

    private static final List<AgentStateVO.OutfitOption> OUTFITS = List.of(
            new AgentStateVO.OutfitOption("default", "星蓝裙"),
            new AgentStateVO.OutfitOption("sakura", "樱色披风"),
            new AgentStateVO.OutfitOption("moon", "月光礼裙"),
            new AgentStateVO.OutfitOption("night", "夜行小斗篷"),
            new AgentStateVO.OutfitOption("sunset", "晚霞纱裙"),
            new AgentStateVO.OutfitOption("forest", "苔绿小袄")
    );

    private final AgentStateMapper agentStateMapper;
    private final ChatLogMapper chatLogMapper;
    private final SearchService searchService;
    private final LlmClient llmClient;

    @Value("${poetry.agent.nickname:诗诗}")
    private String nickname;
    @Value("${poetry.agent.mood-threshold-quiet:600}")
    private int thresholdQuiet;
    @Value("${poetry.agent.mood-threshold-calm:3600}")
    private int thresholdCalm;
    @Value("${poetry.agent.mood-threshold-happy:10800}")
    private int thresholdHappy;

    public AgentService(AgentStateMapper agentStateMapper, ChatLogMapper chatLogMapper,
                        SearchService searchService, LlmClient llmClient) {
        this.agentStateMapper = agentStateMapper;
        this.chatLogMapper = chatLogMapper;
        this.searchService = searchService;
        this.llmClient = llmClient;
    }

    // ---------------------------------------------------------------- 状态

    /** 游客也能看到一个安静等着的诗诗 */
    public AgentStateVO state(Long userId) {
        if (userId == null) {
            AgentStateVO guest = new AgentStateVO();
            guest.setNickname(nickname);
            guest.setOutfit("default");
            guest.setMood("waiting");
            guest.setMoodLabel("等待");
            guest.setMoodText("我还不知道你的名字，先在这里等你。");
            guest.setTodaySeconds(0);
            guest.setTotalSeconds(0L);
            guest.setTodayText("今天还没见到你");
            guest.setAiEnabled(llmClient.isEnabled());
            guest.setOutfits(OUTFITS);
            return guest;
        }
        AgentState state = ensureState(userId);
        // 跨天自动归零：今天之前的心跳不累加
        int todaySeconds = LocalDate.now().equals(state.getStatDay()) && state.getTodaySeconds() != null
                ? state.getTodaySeconds() : 0;
        return buildVO(state, todaySeconds);
    }

    @Transactional
    public AgentStateVO heartbeat(Long userId, int seconds) {
        // 单次心跳最多计 120 秒，防止前端伪造
        int safe = Math.min(120, Math.max(0, seconds));
        ensureState(userId);
        agentStateMapper.updateHeartbeat(userId, safe, LocalDate.now());
        AgentState fresh = agentStateMapper.findByUser(userId);
        int todaySeconds = LocalDate.now().equals(fresh.getStatDay()) ? fresh.getTodaySeconds() : 0;
        return buildVO(fresh, todaySeconds);
    }

    @Transactional
    public AgentStateVO setOutfit(Long userId, String outfit) {
        boolean valid = OUTFITS.stream().anyMatch(o -> o.getCode().equals(outfit));
        if (!valid) {
            throw new BizException("没有这套衣服哦");
        }
        ensureState(userId);
        agentStateMapper.updateOutfit(userId, outfit);
        AgentState fresh = agentStateMapper.findByUser(userId);
        int todaySeconds = LocalDate.now().equals(fresh.getStatDay()) ? fresh.getTodaySeconds() : 0;
        return buildVO(fresh, todaySeconds);
    }

    // ---------------------------------------------------------------- 对话

    @Transactional
    public ChatReplyVO chat(Long userId, String message) {
        saveLog(userId, "user", message);
        AgentStateVO state = state(userId);

        // 1. 判断是否在让诗诗检索站内内容
        String query = extractQuery(message);
        List<SearchHitVO> hits = query == null ? List.of() : searchService.search(query, 5);

        // 2. 组织提示词
        List<Map<String, String>> messages = new ArrayList<>();
        messages.add(Map.of("role", "system", "content", systemPrompt(state, hits, query)));
        // 检索类回答必须以本次检索结果为准，不喂历史，避免模型把上一轮提到的作品混进来
        if (query == null) {
            for (ChatLog log : recentHistory(userId, 8)) {
                messages.add(Map.of("role", "user".equals(log.getRole()) ? "user" : "assistant", "content", log.getContent()));
            }
        }
        messages.add(Map.of("role", "user", "content", message));

        String reply = llmClient.chat(messages);
        if (reply == null || reply.isBlank()) {
            reply = fallbackReply(state, query, hits, message);
        }
        saveLog(userId, "agent", reply);

        ChatReplyVO vo = new ChatReplyVO();
        vo.setReply(reply);
        vo.setMood(state.getMood());
        vo.setMoodLabel(state.getMoodLabel());
        vo.setHits(hits);
        return vo;
    }

    /**
     * 评论区 @诗诗 触发，返回一句简短的回应。
     * 如果评论本身是在让诗诗找东西，会顺带做一次站内检索。
     */
    public String commentReply(Long userId, Long postId, String comment, PostVO post) {
        AgentStateVO state = state(userId);
        String content = comment.replace("@诗诗", "").trim();
        String query = extractQuery(content);
        List<SearchHitVO> hits = query == null ? List.of() : searchService.search(query, 4);

        StringBuilder system = new StringBuilder();
        system.append("你是「∞ + 诗行」的陪伴智能体诗诗，语气温柔有诗意，像坐在读者旁边的朋友。");
        system.append("当前心情：").append(state.getMoodLabel()).append("。");
        system.append("读者在作品《")
              .append(post == null || post.getTitle() == null ? "无题" : post.getTitle())
              .append("》下 @ 了你。请针对 TA 的话回应 1-2 句，不超过 60 字，不要自称 AI，不要复述原文。");
        if (query != null) {
            system.append("TA 在让你检索站内作品，检索词是“").append(query).append("”。");
            if (hits.isEmpty()) {
                system.append("站内没有相关作品，请如实说明并邀请 TA 自己写一篇。");
            } else {
                system.append("站内检索结果（这是唯一可信来源，不要编造其它作品，也不要自己创作诗句冒充站内作品）：");
                for (SearchHitVO hit : hits) {
                    system.append("《").append(hit.getTitle() == null ? "无题" : hit.getTitle())
                          .append("》(").append(hit.getAuthorNickname()).append(") ");
                    String snippet = hit.getSnippet() == null ? "" : hit.getSnippet().replaceAll("\\s+", " ").trim();
                    if (!snippet.isEmpty()) {
                        system.append("片段：").append(snippet.length() > 40 ? snippet.substring(0, 40) : snippet).append(" ");
                    }
                }
                system.append("如果用引号写诗句，只能原样引用上面的“片段”，一个字都不能改；没有片段就只提标题和作者。");
                system.append("不要出现“作者：”三个字，直接说“××写的《标题》”。");
            }
        }

        List<Map<String, String>> messages = new ArrayList<>();
        messages.add(Map.of("role", "system", "content", system.toString()));
        messages.add(Map.of("role", "user", "content", content.isEmpty() ? "（只 @ 了你一下）" : content));
        String reply = llmClient.chat(messages);

        if (reply == null || reply.isBlank()) {
            reply = fallbackCommentReply(state, content, query, hits);
        }
        return reply.length() > 200 ? reply.substring(0, 200) : reply;
    }

    private String fallbackCommentReply(AgentStateVO state, String content, String query, List<SearchHitVO> hits) {
        if (query != null) {
            if (hits.isEmpty()) {
                return "我在站里找了一圈，还没找到和「" + query + "」有关的作品。要不要你写第一篇？";
            }
            StringBuilder sb = new StringBuilder("我找到 " + hits.size() + " 篇和「" + query + "」有关的：");
            for (int i = 0; i < hits.size(); i++) {
                sb.append(i + 1).append(".《").append(displayTitle(hits.get(i))).append("》");
                if (i < hits.size() - 1) {
                    sb.append("、");
                }
            }
            sb.append("。想从哪一篇开始读？");
            return sb.toString();
        }
        if (content.matches(".*(心情|状态|在吗|多久|时长|陪我|累了|难过|开心).*")) {
            return moodText(state.getMood()) + "（" + state.getTodayText() + "）";
        }
        if (content.isEmpty()) {
            return "我在呢，这一页我读完了，也把它收进了星星里。";
        }
        return "我在呢。" + (content.length() > 24 ? content.substring(0, 24) + "…" : content) + "——这句我也悄悄记下了。";
    }

    /** 没有标题的作品，用正文前 12 个字代替，避免回复里出现一堆「无题」 */
    private String displayTitle(SearchHitVO hit) {
        String title = hit.getTitle();
        if (title != null && !title.isBlank()) {
            return title;
        }
        String snippet = hit.getSnippet() == null ? "" : hit.getSnippet().replaceAll("\\s+", " ").trim();
        if (snippet.isEmpty()) {
            return "无题";
        }
        return snippet.length() > 12 ? snippet.substring(0, 12) + "…" : snippet;
    }

    // ---------------------------------------------------------------- 内部方法

    private AgentState ensureState(Long userId) {
        AgentState state = agentStateMapper.findByUser(userId);
        if (state == null) {
            state = new AgentState();
            state.setUserId(userId);
            state.setOutfit("default");
            state.setTodaySeconds(0);
            state.setTotalSeconds(0L);
            state.setStatDay(LocalDate.now());
            agentStateMapper.insert(state);
            state = agentStateMapper.findByUser(userId);
        }
        return state;
    }

    private AgentStateVO buildVO(AgentState state, int todaySeconds) {
        String mood = moodOf(todaySeconds);
        AgentStateVO vo = new AgentStateVO();
        vo.setNickname(nickname);
        vo.setOutfit(state.getOutfit() == null ? "default" : state.getOutfit());
        vo.setMood(mood);
        vo.setMoodLabel(moodLabel(mood));
        vo.setMoodText(moodText(mood));
        vo.setTodaySeconds(todaySeconds);
        vo.setTotalSeconds(state.getTotalSeconds() == null ? 0L : state.getTotalSeconds());
        vo.setTodayText(humanDuration(todaySeconds));
        vo.setAiEnabled(llmClient.isEnabled());
        vo.setOutfits(OUTFITS);
        return vo;
    }

    private String moodOf(int todaySeconds) {
        if (todaySeconds < thresholdQuiet) {
            return "quiet";
        }
        if (todaySeconds < thresholdCalm) {
            return "calm";
        }
        if (todaySeconds < thresholdHappy) {
            return "happy";
        }
        return "excited";
    }

    private String moodLabel(String mood) {
        return switch (mood) {
            case "quiet" -> "想你";
            case "calm" -> "平静";
            case "happy" -> "开心";
            case "excited" -> "雀跃";
            default -> "等待";
        };
    }

    private String moodText(String mood) {
        return switch (mood) {
            case "quiet" -> "你才来了一小会儿，我先安静地陪着你。";
            case "calm" -> "今天的风很轻，我就在这里。";
            case "happy" -> "你陪了我这么久，我的裙角都在发光啦。";
            case "excited" -> "我们待在一起好久好久，星星都为我亮着。";
            default -> "我还不知道你的名字，先在这里等你。";
        };
    }

    private String humanDuration(int seconds) {
        if (seconds <= 0) {
            return "今天还没见到你";
        }
        int hours = seconds / 3600;
        int minutes = (seconds % 3600) / 60;
        if (hours > 0) {
            return "今天陪了你 " + hours + " 小时 " + minutes + " 分钟";
        }
        return "今天陪了你 " + Math.max(1, minutes) + " 分钟";
    }

    private String systemPrompt(AgentStateVO state, List<SearchHitVO> hits, String query) {
        StringBuilder sb = new StringBuilder();
        sb.append("你是「∞ + 诗行」网站里的陪伴智能体，名字叫诗诗，形象是一个 Q 版小女孩。");
        sb.append("你温柔、安静、有诗意，说话像坐在对方身边轻声聊天，不用 emoji，不自称 AI 或助手。");
        sb.append("回答控制在 80 字以内，语气随心情变化（当前心情：").append(state.getMoodLabel()).append("）。");
        sb.append("当前状态：").append(state.getTodayText()).append("。");
        sb.append("这个网站收藏着用户写的三行情诗与短篇故事，主题多为爱、思念、告别与被记住。");
        if (query != null) {
            sb.append("用户这一句是在让你检索站内公开作品，检索词是“").append(query).append("”。");
            if (hits.isEmpty()) {
                sb.append("站内没有搜到相关作品，请如实告诉对方，并邀请 TA 自己写一篇。");
            } else {
                sb.append("站内检索到以下作品，这是你唯一可信的来源：只介绍这些作品，不要编造其它作品。");
                sb.append("如果要引用正文，只能原样使用下面给出的片段，绝对不能自己创作诗句冒充站内作品；没有片段就只报标题与作者。");
                for (SearchHitVO hit : hits) {
                    sb.append("《").append(hit.getTitle() == null ? "无题" : displayTitle(hit))
                      .append("》 作者：").append(hit.getAuthorNickname() == null ? "佚名" : hit.getAuthorNickname());
                    String snippet = hit.getSnippet() == null ? "" : hit.getSnippet().replaceAll("\\s+", " ").trim();
                    if (!snippet.isEmpty()) {
                        sb.append("；片段：").append(snippet.length() > 80 ? snippet.substring(0, 80) : snippet);
                    }
                    sb.append("。");
                }
                sb.append("推荐时用 1-2 句自然的话介绍其中一篇（说出标题和作者），不要照抄“《标题》 作者：xx”的字段格式，也不要罗列全部。");
                sb.append("不要出现“作者：”三个字，直接说成“××写的《标题》”这种口头说法。");
            }
        }
        return sb.toString();
    }

    /**
     * 识别"检索意图"。没有检索意图时返回 null。
     */
    private String extractQuery(String message) {
        boolean intent = false;
        for (String hint : SEARCH_HINTS) {
            if (message.contains(hint)) {
                intent = true;
                break;
            }
        }
        if (!intent) {
            return null;
        }
        String q = message;
        for (String hint : SEARCH_HINTS) {
            q = q.replace(hint, " ");
        }
        q = q.replaceAll("[\\p{Punct}，。？！、：；“”‘’·…]", " ");
        for (String noise : QUERY_NOISE) {
            q = q.replace(noise, " ");
        }
        q = q.replaceAll("\\s+", " ").trim();
        return q.isEmpty() ? null : q;
    }

    private List<ChatLog> recentHistory(Long userId, int limit) {
        List<ChatLog> logs = chatLogMapper.selectRecent(userId, limit);
        // 查询是按 id 倒序的，反转成时间正序
        List<ChatLog> ordered = new ArrayList<>(logs);
        java.util.Collections.reverse(ordered);
        // 去掉刚插入的这条用户消息，避免重复
        if (!ordered.isEmpty() && "user".equals(ordered.get(ordered.size() - 1).getRole())) {
            ordered.remove(ordered.size() - 1);
        }
        return ordered;
    }

    private void saveLog(Long userId, String role, String content) {
        ChatLog log = new ChatLog();
        log.setUserId(userId);
        log.setRole(role);
        log.setContent(content);
        chatLogMapper.insert(log);
    }

    /**
     * 本地规则应答：保证没有大模型 key 时，诗诗依然"能聊、能检索"
     */
    private String fallbackReply(AgentStateVO state, String query, List<SearchHitVO> hits, String message) {
        StringBuilder sb = new StringBuilder();
        if (query != null) {
            if (hits.isEmpty()) {
                sb.append("我在站里翻了一圈，暂时没找到和「").append(query).append("」有关的作品。")
                  .append("要不要你写一篇，让它成为第一篇？");
            } else {
                sb.append("我在站内找到了 ").append(hits.size()).append(" 篇和「").append(query).append("」有关的作品：");
                for (int i = 0; i < hits.size(); i++) {
                    SearchHitVO hit = hits.get(i);
                    sb.append(i + 1).append(".《")
                      .append(hit.getTitle() == null ? "无题" : hit.getTitle())
                      .append("》(").append(hit.getAuthorNickname() == null ? "佚名" : hit.getAuthorNickname())
                      .append(")　");
                }
                sb.append("要我陪你一篇篇读过去吗？");
            }
            return sb.toString();
        }
        // 普通闲聊：按心情给不同回应，并对用户的话做轻度呼应
        String trimmed = message.length() > 18 ? message.substring(0, 18) + "…" : message;
        return switch (state.getMood()) {
            case "quiet" -> "我在的。" + trimmed + "——这句话我先替你收着，等你想说更多的时候，我还在这儿。";
            case "calm" -> "嗯，我听见了。" + "「" + trimmed + "」，像一句还没写完的诗，要不要把它写下来？";
            case "happy" -> "你来了真好。" + "刚才你说「" + trimmed + "」，我把它挂在星星上了。";
            case "excited" -> "我们待了这么久，我把你说的话都记在小本子里啦——「" + trimmed + "」。";
            default -> "我在听，你慢慢说。";
        };
    }

    /** 供其他服务查询当前心情文案 */
    public Map<String, String> moodBrief(Long userId) {
        AgentStateVO state = state(userId);
        Map<String, String> brief = new LinkedHashMap<>();
        brief.put("mood", state.getMood());
        brief.put("label", state.getMoodLabel());
        brief.put("text", state.getMoodText());
        return brief;
    }
}
