package com.poetryisle.service;

import com.poetryisle.mapper.PostMapper;
import com.poetryisle.vo.PostVO;
import com.poetryisle.vo.SearchHitVO;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

/**
 * 站内简易倒排索引。
 * <p>
 * 思路：把公开作品的标题、正文、标签、作者昵称切成词（中文取双字，英文按空白切），
 * 建立 词 -> 作品 id 的映射，并缓存每条作品的原文用于生成摘要。
 * 索引在首次检索时构建，60 秒后自动失效，发布新作品后主动失效，避免每次都全表扫描。
 */
@Service
public class SearchService {

    private static final long TTL_MILLIS = 60_000L;
    /** 常见虚词，切出来的双字若命中这些则丢弃 */
    private static final Set<String> STOP_WORDS = Set.of(
            "的", "了", "是", "在", "我", "你", "他", "她", "它", "们", "和", "与", "就", "都", "也", "很", "又",
            "一个", "什么", "怎么", "可以", "如果", "因为", "所以", "但是", "然后", "还是", "这个", "那个",
            "the", "and", "for", "you", "are", "was", "with", "that", "this", "have", "from", "什么时候"
    );

    private final PostMapper postMapper;

    private volatile Map<String, Set<Long>> invertedIndex = Map.of();
    private final Map<Long, PostVO> docCache = new ConcurrentHashMap<>();
    private volatile long builtAt = 0L;

    public SearchService(PostMapper postMapper) {
        this.postMapper = postMapper;
    }

    /** 发布/删除作品后调用，让下一次检索重新建索引 */
    public void invalidate() {
        builtAt = 0L;
    }

    public List<SearchHitVO> search(String keyword, int limit) {
        if (keyword == null || keyword.isBlank()) {
            return List.of();
        }
        ensureIndex();
        List<String> tokens = tokenize(keyword.trim());
        if (tokens.isEmpty()) {
            return List.of();
        }

        Map<Long, Integer> scores = new HashMap<>();
        for (String token : tokens) {
            Set<Long> ids = invertedIndex.get(token);
            if (ids == null) {
                // 退化为前缀匹配，支持"月"这类单字查询
                for (Map.Entry<String, Set<Long>> entry : invertedIndex.entrySet()) {
                    if (entry.getKey().startsWith(token)) {
                        for (Long id : entry.getValue()) {
                            scores.merge(id, token.length() >= 2 ? 3 : 1, Integer::sum);
                        }
                    }
                }
                continue;
            }
            for (Long id : ids) {
                scores.merge(id, token.length() >= 2 ? 6 : 2, Integer::sum);
            }
        }

        // 标题命中的加权
        for (Long id : scores.keySet()) {
            PostVO doc = docCache.get(id);
            if (doc == null) {
                continue;
            }
            String title = doc.getTitle() == null ? "" : doc.getTitle();
            for (String token : tokens) {
                if (title.contains(token)) {
                    scores.merge(id, 8, Integer::sum);
                }
            }
        }

        List<SearchHitVO> hits = new ArrayList<>();
        scores.entrySet().stream()
                .sorted((a, b) -> b.getValue() - a.getValue())
                .limit(limit)
                .forEach(e -> {
                    PostVO doc = docCache.get(e.getKey());
                    if (doc == null) {
                        return;
                    }
                    SearchHitVO hit = new SearchHitVO();
                    hit.setId(doc.getId());
                    hit.setType(doc.getType());
                    hit.setTitle(doc.getTitle());
                    hit.setAuthorNickname(doc.getAuthorNickname());
                    hit.setLikeCount(doc.getLikeCount());
                    hit.setScore(e.getValue());
                    hit.setSnippet(snippet(doc, tokens));
                    hits.add(hit);
                });
        return hits;
    }

    private void ensureIndex() {
        if (System.currentTimeMillis() - builtAt < TTL_MILLIS && !invertedIndex.isEmpty()) {
            return;
        }
        synchronized (this) {
            if (System.currentTimeMillis() - builtAt < TTL_MILLIS && !invertedIndex.isEmpty()) {
                return;
            }
            List<PostVO> docs = postMapper.selectAllPublic();
            Map<String, Set<Long>> index = new HashMap<>();
            docCache.clear();
            for (PostVO doc : docs) {
                docCache.put(doc.getId(), doc);
                String text = String.join(" ",
                        doc.getTitle() == null ? "" : doc.getTitle(),
                        doc.getContent() == null ? "" : doc.getContent(),
                        doc.getTag() == null ? "" : doc.getTag(),
                        doc.getAuthorNickname() == null ? "" : doc.getAuthorNickname());
                for (String token : tokenize(text)) {
                    index.computeIfAbsent(token, k -> new HashSet<>()).add(doc.getId());
                }
            }
            invertedIndex = index;
            builtAt = System.currentTimeMillis();
        }
    }

    /**
     * 中文按相邻两个字切分（"初夏的风" -> 初夏 / 夏的 / 的风），英文和数字按空白与标点切分。
     */
    static List<String> tokenize(String text) {
        List<String> tokens = new ArrayList<>();
        if (text == null) {
            return tokens;
        }
        String cleaned = text.replaceAll("[\\p{Punct}\\s]+", " ").trim().toLowerCase(Locale.ROOT);
        for (String part : cleaned.split(" ")) {
            if (part.isEmpty()) {
                continue;
            }
            if (part.matches("[a-z0-9]+")) {
                if (part.length() >= 2 && !STOP_WORDS.contains(part)) {
                    tokens.add(part);
                }
                continue;
            }
            // 含中文的片段，逐字取双字组合
            for (int i = 0; i < part.length() - 1; i++) {
                String bigram = part.substring(i, i + 2);
                if (!STOP_WORDS.contains(bigram) && !bigram.matches("[\\p{Punct}\\s]+")) {
                    tokens.add(bigram);
                }
            }
            if (part.length() == 1) {
                tokens.add(part);
            }
        }
        return tokens;
    }

    private String snippet(PostVO doc, List<String> tokens) {
        String content = doc.getContent() == null ? "" : doc.getContent().replace("\n", " ");
        int pos = -1;
        for (String token : tokens) {
            pos = content.indexOf(token);
            if (pos >= 0) {
                break;
            }
        }
        if (pos < 0) {
            pos = 0;
        }
        int start = Math.max(0, pos - 18);
        int end = Math.min(content.length(), start + 70);
        String piece = content.substring(start, end);
        return (start > 0 ? "…" : "") + piece + (end < content.length() ? "…" : "");
    }
}
