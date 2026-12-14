package com.poetryisle.seed;

import com.poetryisle.entity.Post;
import com.poetryisle.entity.TreeHole;
import com.poetryisle.entity.User;
import com.poetryisle.mapper.PostMapper;
import com.poetryisle.mapper.TreeHoleMapper;
import com.poetryisle.mapper.UserMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.List;

/**
 * 首次启动时写入演示数据，让站点一打开就有内容可看。
 * 只在 users 表为空时执行，重复启动不会重复插入。
 * 演示账号密码统一为 123456。
 */
@Component
public class DataSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);

    private final UserMapper userMapper;
    private final PostMapper postMapper;
    private final TreeHoleMapper treeHoleMapper;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(UserMapper userMapper, PostMapper postMapper,
                      TreeHoleMapper treeHoleMapper, PasswordEncoder passwordEncoder) {
        this.userMapper = userMapper;
        this.postMapper = postMapper;
        this.treeHoleMapper = treeHoleMapper;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (userMapper.findByUsername("hualluo") != null) {
            return;
        }
        log.info("初始化演示数据…");

        Long uid1 = createUser("hualluo", "花落", "把每个夏天都写成信。");
        Long uid2 = createUser("paoli", "小炮梨", "第 285 封信，还在写。");
        Long uid3 = createUser("he", "He.", "南方的雨，总让我想起一个人。");
        Long uid4 = createUser("aruan", "阿阮", "旧诗集里藏着没说完的话。");
        Long uid5 = createUser("wanxing", "晚星", "图书馆闭馆的铃声，是心动的开始。");

        createPost(uid1, "story", "初夏",
                "教室后门的风掀起窗帘时，我第一次看见她。\n\n白衬衫领口别着半片蝉蜕，侧脸浸在斜斜的阳光里——睫毛投下的影影像未干的墨，发梢沾着点操场边的蒲公英绒毛。她正低头捡笔，耳后碎发被风推得蹭过耳廓，像只胆怯的蝶。\n\n后来总在走廊转角遇见，她手里的习题册永远卷着角，校服袖口洗得发白。直到某天暴雨，我看见她站在教学楼屋檐下，指尖无意识地划着墙面上「夏天」的刻痕，侧脸被雨雾晕成半透明的轮廓。\n\n原来有些人不需要开口，就把整个初夏，种进了别人眼里。",
                "初遇", 45);

        createPost(uid2, "story", "给 M 的第 285 封信",
                "亲爱的 M：展信佳。这是我们在一起的第 285 天。\n\n春日里挤在一把伞下踩过的青石板路，夏夜里在天台分享的半块西瓜，秋风吹落银杏叶时你牵住我的手，冬雪覆盖屋檐时我们呵出的白气。那些细碎的瞬间串起来，就是我能想到的，最温暖的时光。",
                "热恋", 58);

        createPost(uid3, "story", "致少年 Y：未寄出的信",
                "亲爱的 Y：最近天气又变冷了，不知道永州天气好不好，你好不好？\n\n那年校运会我崴了脚，是你背着我穿过熙攘的人群，校服后背沾着的青草渍，我记了好多年。后来你转学去了南方，从此我的日记里，多了一个没有落款的名字，和数不清的、没说出口的惦念。",
                "暗恋", 42);

        createPost(uid4, "story", "未完的信",
                "我以为我不喜欢你了，毕竟时间过去了很久。直到昨天收拾旧物，翻出你送我的那本诗集，扉页上你写的小字还清晰可见，窗外突然飘起了细雨，就像那年你说再见的那天。\n\n原来有些情绪，从来没有消失，只是被藏在了时光的褶皱里。",
                "暗恋", 41);

        createPost(uid5, "story", "图书馆的灯",
                "图书馆闭馆的铃声响起时，我才发现窗外已经下起了雨。抱着书站在门口发愁，身后突然递来一把格子伞。\n\n是那个总坐在靠窗位置的男生，他的袖口沾着墨水渍，笑容干净得像伞面的格子。我们并肩走在雨里，雨声淅淅沥沥，伞下的空气很安静，我却听见自己的心跳，一声比一声清晰。",
                "心动", 39);

        createPost(uid1, "story", "老巷的槐",
                "老巷口的槐树又开花了，细碎的白花簌簌往下落，像那年夏天你肩上的碎雪。\n\n我们曾蹲在树下分吃一包话梅，你说槐花香里藏着整个童年。后来你搬去了高楼林立的新区，再也没回来过。如今我路过老巷，总忍不住停下脚步，风一吹，好像还能听见你那时的笑声，轻得像槐花瓣。",
                "怀念", 38);

        createPost(uid5, "poem", null,
                "你是我写过\n最短的诗\n却要用一生读完",
                "告白", 66);

        createPost(uid4, "poem", null,
                "山有木兮木有枝\n心悦君兮君不知\n这句话我念了很多年",
                "暗恋", 54);

        createPost(uid2, "poem", null,
                "把想念折成纸船\n放进今夜的风里\n它会替我抵达你窗前",
                "异地恋", 47);

        createPost(uid1, "poem", null,
                "我不怕等\n我怕等到最后\n连等你的理由都忘了",
                "等待", 33);

        createTreeHole("今天天气很好，我想你了。", null);
        createTreeHole("如果思念有声音，恐怕你早已震耳欲聋。", null);
        createTreeHole("想把这段日子好好收起来，等以后笑着说出来。", null);

        log.info("演示数据初始化完成：5 个用户 / 10 篇作品 / 3 条树洞");
    }

    private Long createUser(String username, String nickname, String bio) {
        User user = new User();
        user.setUsername(username);
        user.setPassword(passwordEncoder.encode("123456"));
        user.setNickname(nickname);
        user.setAvatar(com.poetryisle.service.AuthService.DEFAULT_AVATAR);
        user.setBio(bio);
        user.setRole("USER");
        userMapper.insert(user);
        return user.getId();
    }

    private void createPost(Long uid, String type, String title, String content, String tag, int likeCount) {
        Post post = new Post();
        post.setUserId(uid);
        post.setType(type);
        post.setTitle(title);
        post.setContent(content);
        post.setTag(tag);
        post.setIsPublic(1);
        postMapper.insert(post);
        // 让热榜一开始就有层次
        for (int i = 0; i < likeCount; i++) {
            postMapper.incLike(post.getId());
        }
    }

    private void createTreeHole(String content, Long uid) {
        TreeHole hole = new TreeHole();
        hole.setUserId(uid);
        hole.setContent(content);
        treeHoleMapper.insert(hole);
    }
}
