/**
 * ∞ + 诗行 - 主脚本文件
 * 基于诗行.html扩展，保留星空背景和底部导航栏
 * 这里是所有未能说出口的爱，找到的诗的形式
 */

// ========== 配置常量 ==========
const CONFIG = {
    STORAGE_PREFIX: 'poetry_isle_',
    DEFAULT_AVATAR: 'https://c-ssl.dtstatic.com/uploads/blog/202405/18/pGSpzdnQcBN6jNm.thumb.400_0.jpeg',
    CAROUSEL_INTERVAL: 5000,
    STAR_COUNT: 900,
    STORY_RING_RADIUS: 300,
    STORY_RING_SPEED: 0.15,
    DEFAULT_NOTE_COLOR: 'rgba(249, 215, 234, 0.6)' // 默认紫粉色
};

// ========== 存储键名 ==========
const STORAGE_KEYS = {
    STORIES: `${CONFIG.STORAGE_PREFIX}stories`,
    POEMS: `${CONFIG.STORAGE_PREFIX}poems`,
    TREE: `${CONFIG.STORAGE_PREFIX}tree`,
    USER: `${CONFIG.STORAGE_PREFIX}user`,
    VOTES: `${CONFIG.STORAGE_PREFIX}votes`,
    LIKES: `${CONFIG.STORAGE_PREFIX}likes`,
    SELECTED_POEMS: `${CONFIG.STORAGE_PREFIX}selected_poems`,
    HANDBOOK: `${CONFIG.STORAGE_PREFIX}handbook_notes`,
    POEM_LIKES: `${CONFIG.STORAGE_PREFIX}poem_likes`,
    USER_LIKED_POEMS: `${CONFIG.STORAGE_PREFIX}user_liked_poems`
};

// ========== 经典诗词数据 ==========
const CLASSIC_POEMS = [
    {
        id: 'qiaoqiao',
        title: '两情若是久长时，又岂在朝朝暮暮',
        author: '秦观',
        work: '鹊桥仙',
        tags: ['异地恋', '长久之爱'],
        note: '今日热议 💬',
        lines: [
            '纤云弄巧，飞星传恨，银汉迢迢暗度。',
            '金风玉露一相逢，便胜却人间无数。',
            '柔情似水，佳期如梦，忍顾鹊桥归路。',
            '两情若是久长时，又岂在朝朝暮暮。'
        ]
    },
    {
        id: 'zhi-xiangshu',
        title: '致橡树',
        author: '舒婷',
        work: '致橡树',
        tags: ['独立爱情', '平等关系'],
        note: '999+收藏 🌿',
        lines: [
            '我如果爱你——',
            '绝不像攀援的凌霄花，',
            '借你的高枝炫耀自己；',
            '我如果爱你——',
            '绝不学痴情的鸟儿，',
            '为绿荫重复单调的歌曲；',
            '也不止像泉源，',
            '常年送来清凉的慰藉；',
            '也不止像险峰，',
            '增加你的高度，衬托你的威仪。',
            '甚至日光，',
            '甚至春雨。',
            '不，这些都还不够！',
            '我必须是你近旁的一株木棉，',
            '作为树的形象和你站在一起。',
            '根，紧握在地下；',
            '叶，相触在云里。',
            '每一阵风过，',
            '我们都互相致意，',
            '但没有人，',
            '听懂我们的言语。',
            '你有你的铜枝铁干，',
            '像刀，像剑，也像戟；',
            '我有我红硕的花朵，'
        ]
    },
    {
        id: 'li-si',
        title: '曾经沧海难为水，除却巫山不是云',
        author: '元稹',
        work: '离思五首·其四',
        tags: ['深情悼念', '刻骨铭心'],
        note: '经典重温 💔',
        lines: [
            '曾经沧海难为水，',
            '除却巫山不是云。',
            '取次花丛懒回顾，',
            '半缘修道半缘君。'
        ]
    },
    {
        id: 'duan-zhang',
        title: '你站在桥上看风景',
        author: '卞之琳',
        work: '断章',
        tags: ['双向凝望', '命运交错'],
        note: '温柔治愈 ✨',
        lines: [
            '你站在桥上看风景，',
            '看风景的人在楼上看你。',
            '明月装饰了你的窗子，',
            '你装饰了别人的梦。'
        ]
    },
    {
        id: 'jian-jia',
        title: '蒹葭苍苍，白露为霜',
        author: '诗经',
        work: '蒹葭',
        tags: ['追求爱情', '执着等待'],
        note: '诗经名篇 🌾',
        lines: [
            '蒹葭苍苍，白露为霜。',
            '所谓伊人，在水一方。',
            '溯洄从之，道阻且长。',
            '溯游从之，宛在水中央。',
            '',
            '蒹葭萋萋，白露未晞。',
            '所谓伊人，在水之湄。',
            '溯洄从之，道阻且跻。',
            '溯游从之，宛在水中坻。',
            '',
            '蒹葭采采，白露未已。',
            '所谓伊人，在水之涘。',
            '溯洄从之，道阻且右。',
            '溯游从之，宛在水中沚。'
        ]
    }
];

// ========== 轮播图数据 ==========
const CAROUSEL_DATA = [
    {
        url: "https://picx.zhimg.com/v2-54045f79ec23021a400e975cd19595ea_720w.jpg?source=172ae18b",
        alt: "轮播图1",
        title: "心尖上的诗",
        desc: "爱心裁作纸半张，写满春风与情长"
    },
    {
        url: "https://n.sinaimg.cn/sinakd20220418s/151/w1080h671/20220418/a792-71f48c5a90afd6ee5aa2dd1ad2c9a416.jpg",
        alt: "轮播图2",
        title: "山风入诗",
        desc: "青山蘸墨写云章，风过林梢诵旧行"
    },
    {
        url: "https://img.shetu66.com/2023/11/17/1700154640250515.png",
        alt: "轮播图3",
        title: "雾里寻诗",
        desc: "雾锁楼台藏好句，月移花影落诗囊"
    },
    {
        url: "https://img.alicdn.com/imgextra/i1/1866443983/O1CN01wlL1fQ1fIGLcJ78AS_!!1866443983.jpg_q50s50.jpg_.webp",
        alt: "轮播图4",
        title: "戒痕里的诗",
        desc: "指缝相扣裁岁月，戒痕圈住半句诗"
    },
    {
        url: "https://bpic.588ku.com/video_listen/588ku_pic/19/04/16/465de86849874e81e71c97d5aca31d60.jpg",
        alt: "轮播图5",
        title: "落日吻痕",
        desc: "橘海吞尽余晖色，一吻封存暮日诗"
    }
];

// ========== 精选三行情诗数据 ==========
let SELECTED_POEMS = [
    {
        id: 1,
        title: "《云与你》",
        lines: ["想念如果蒸发成云，", "是不是可以飘去你住的小镇，", "落成雨，轻轻敲你的窗。"],
        author: "匿名",
        authorId: "system",
        emoji: "☁️",
        likes: 42,
        time: Date.now() - 86400000 * 3,
        publishTime: Date.now() - 86400000 * 3
    },
    {
        id: 2,
        title: "《左手的字》",
        lines: ["喜欢用左手写我爱你，", "不是习惯，", "是想让心跳离你更近。"],
        author: "匿名",
        authorId: "system",
        emoji: "✍️",
        likes: 35,
        time: Date.now() - 86400000 * 5,
        publishTime: Date.now() - 86400000 * 5
    },
    {
        id: 3,
        title: "《沉默情书》",
        lines: ["给你的情书三行，", "我尚未落笔，", "已然泪流成章。"],
        author: "匿名",
        authorId: "system",
        emoji: "💌",
        likes: 58,
        time: Date.now() - 86400000 * 4,
        publishTime: Date.now() - 86400000 * 4
    },
    {
        id: 4,
        title: "《异地》",
        lines: ["我看过春风十里，见过夏至未至，", "试过秋光潋滟，爱过冬日暖阳，", "全都抵不过你一句：我想见你。"],
        author: "匿名",
        authorId: "system",
        emoji: "📍",
        likes: 47,
        time: Date.now() - 86400000 * 6,
        publishTime: Date.now() - 86400000 * 6
    },
    {
        id: 5,
        title: "《青丝与鬓角》",
        lines: ["从爱你的青丝，", "到爱你花白的鬓角，", "只要是你就好。"],
        author: "匿名",
        authorId: "system",
        emoji: "👵",
        likes: 39,
        time: Date.now() - 86400000 * 7,
        publishTime: Date.now() - 86400000 * 7
    },
    {
        id: 6,
        title: "《少写一行》",
        lines: ["反正她又看不到，", "少写一行有何妨。"],
        author: "周将",
        authorId: "system",
        emoji: "🙈",
        likes: 63,
        time: Date.now() - 86400000 * 2,
        publishTime: Date.now() - 86400000 * 2
    },
    {
        id: 7,
        title: "《颠倒》",
        lines: ["螃蟹在剥我的壳，", "笔记本在写我，", "漫天的我落在枫叶上雪花上，而你在想我。"],
        author: "小雨",
        authorId: "system",
        emoji: "🦀",
        likes: 71,
        time: Date.now() - 86400000 * 8,
        publishTime: Date.now() - 86400000 * 8
    },
    {
        id: 8,
        title: "《湘行散记》",
        lines: ["我走过许多地方的桥，", "看过许多次数的云，", "却只爱过一个正当最好年龄的人。"],
        author: "墨染",
        authorId: "system",
        emoji: "🌉",
        likes: 54,
        time: Date.now() - 86400000 * 9,
        publishTime: Date.now() - 86400000 * 9
    },
    {
        id: 9,
        title: "《废话情书》",
        lines: ["我爱你，", "剩下两行，", "全都是废话。"],
        author: "隔夜混沌",
        authorId: "system",
        emoji: "💬",
        likes: 66,
        time: Date.now() - 86400000 * 10,
        publishTime: Date.now() - 86400000 * 10
    },
    {
        id: 10,
        title: "《反话》",
        lines: ["我喜欢你，", "第一行是假的，", "第二行也是假的。"],
        author: "匿名",
        authorId: "system",
        emoji: "🔄",
        likes: 48,
        time: Date.now() - 86400000 * 11,
        publishTime: Date.now() - 86400000 * 11
    },
    {
        id: 11,
        title: "《等你》",
        lines: ["从不问你为什么迟到，", "因为我才是，", "那个一直在等你的人。"],
        author: "匿名",
        authorId: "system",
        emoji: "⏳",
        likes: 52,
        time: Date.now() - 86400000 * 12,
        publishTime: Date.now() - 86400000 * 12
    },
     {
        id: 12,
        title: "《未说的心跳》",
        lines: ["风替我吻过你的发梢，", "云替我遮过你的衣角，", "我替我，守着没说的心跳。"],
        author: "匿名",
        authorId: "system",
        emoji: "❤️",
        likes: 55,
        time: Date.now() - 86400000 * 12.5, // 12.5天前（介于id11和id13之间，时间连贯）
        publishTime: Date.now() - 86400000 * 12.5
    },
    {
        id: 13,
        title: "《南北的距离》",
        lines: ["我把日历上的数字一个一个划掉", "你翻着书", "读着南北的距离一页一页减少"],
        author: "江秀珠",
        authorId: "system",
        emoji: "🌍",
        likes: 37,
        time: Date.now() - 86400000 * 13, // 13天前
        publishTime: Date.now() - 86400000 * 13
    },
    // 你指定的4首诗作（id14-17，连续无空缺）
    {
        id: 14,
        title: "《偷瞄》",
        lines: ["我假装看窗外的云，", "余光却描了千百遍，", "你低头笑的侧脸。"],
        author: "匿名",
        authorId: "system",
        emoji: "👀",
        likes: 57,
        time: Date.now() - 86400000 * 14, // 14天前
        publishTime: Date.now() - 86400000 * 14
    },
    {
        id: 15,
        title: "《草稿纸心事》",
        lines: ["草稿纸写满了公式，", "角落却藏着你的名字，", "一笔一划都是心事。"],
        author: "匿名",
        authorId: "system",
        emoji: "📝",
        likes: 59,
        time: Date.now() - 86400000 * 15, // 15天前
        publishTime: Date.now() - 86400000 * 15
    },
    {
        id: 16,
        title: "《风的告白》",
        lines: ["风路过你的窗台，", "我托它带了句告白，", "不知你听没听明白。"],
        author: "匿名",
        authorId: "system",
        emoji: "🌬️",
        likes: 53,
        time: Date.now() - 86400000 * 16, // 16天前
        publishTime: Date.now() - 86400000 * 16
    },
    {
        id: 17,
        title: "《余光》",
        lines: ["课本挡住半张脸，", "余光却绕过了窗沿，", "落满你坐的那边。"],
        author: "匿名",
        authorId: "system",
        emoji: "📖",
        likes: 51,
        time: Date.now() - 86400000 * 17, // 17天前
        publishTime: Date.now() - 86400000 * 17
    }
];

// ========== 默认数据 ==========
const DEFAULT_DATA = {
    stories: [
        {
            id: Date.now(),
            title: "初夏",
            author: "花落",
            authorId: "system",
            content: "教室后门的风掀起窗帘时，我第一次看见她。\n\n白衬衫领口别着半片蝉蜕，侧脸浸在斜斜的阳光里——睫毛投下的阴影像未干的墨，发梢沾着点操场边的蒲公英绒毛。她正低头捡笔，耳后碎发被风推得蹭过耳廓，像只胆怯的蝶。\n\n后来总在走廊转角遇见，她手里的习题册永远卷着角，校服袖口洗得发白。直到某天暴雨，我看见她站在教学楼屋檐下，指尖无意识地划着墙面上「夏天」的刻痕，侧脸被雨雾晕成半透明的轮廓。\n\n原来有些人不需要开口，就把整个初夏，种进了别人眼里。",
            tag: "初遇",
            reads: 324,
            likes: 45,
            time: Date.now() - 86400000 * 5,
            publishTime: Date.now() - 86400000 * 5,
            image: "https://ts1.cn.mm.bing.net/th/id/OIP-C.JuyiiWSXOl5wjfl53i14AgHaEo?w=251&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.5&pid=3.1&rm=2"
        },
        {
            id: Date.now() + 1,
            title: "给M的第285封信",
            author: "小炮梨",
            authorId: "system",
            content: "亲爱的M：展信佳。这是我们在一起的第285天。看着时间很短，但我们也在一起经历了好多好多事。春日里挤在一把伞下踩过的青石板路，夏夜里在天台分享的半块西瓜，秋风吹落银杏叶时你牵住我的手，冬雪覆盖屋檐时我们呵出的白气。那些细碎的瞬间串起来，就是我能想到的，最温暖的时光。", 
            tag:["热恋", "双女主"], 
            reads: 215,
            likes: 58,
            page: 'le1.html',
            time: Date.now() - 86400000 * 3,
            publishTime: Date.now() - 86400000 * 3,
            image: "https://tse1-mm.cn.bing.net/th/id/OIP-C.K-Rgy0HcOxMSA6IINLMhXwHaEo?w=294&h=183&c=7&r=0&o=5&cb=ucfimg2&dpr=1.5&pid=1.7&ucfimg=1"
        },
        {
            id: Date.now() + 2,
            title: "致少年Y：未寄出的信",
            author: "He.",
            authorId: "system",
            content:"亲爱的Y：最近天气又变冷了，不知道永州天气好不好，你好不好？从未想过我们会有交集。那年校运会我崴了脚，是你背着我穿过熙攘的人群，校服后背沾着的青草渍，我记了好多年。后来你转学去了南方，从此我的日记里，多了一个没有落款的名字，和数不清的、没说出口的惦念。", 
            tag:["暗恋", "双男主"],  
            reads: 189,
            likes: 42,
            page: 'gey2.html',
            time: Date.now() - 86400000 * 7,
            publishTime: Date.now() - 86400000 * 7,
            image:"https://tse3-mm.cn.bing.net/th/id/OIP-C.b8oQ7jhINCJ2spROmRXyHQHaI4?w=197&h=236&c=7&r=0&o=5&cb=ucfimg2&dpr=1.5&pid=1.7&ucfimg=1"
        },
        {
            id: Date.now() + 3,
            title: "未完的信",
            author: "阿阮",
            authorId: "system",
            content:"我以为我不喜欢你了，毕竟时间过去了很久，我也很少想起你，再深的喜欢也会随着时间淡去。直到昨天收拾旧物，翻出你送我的那本诗集，扉页上你写的小字还清晰可见，窗外突然飘起了细雨，就像那年你说再见的那天。原来有些情绪，从来没有消失，只是被藏在了时光的褶皱里。", 
            tag:"暗恋",           
            reads: 175,
            likes: 42,
            page: 'le2.html',
            time: Date.now() - 86400000 * 6,
            publishTime: Date.now() - 86400000 * 6,
             image:"https://tse2-mm.cn.bing.net/th/id/OIP-C.nKetvjjSggVKwC55M-AzUwAAAA?w=180&h=180&c=7&r=0&o=5&cb=ucfimg2&dpr=1.5&pid=1.7&ucfimg=1"
        },
         {
            id: Date.now() + 4,
            title:"老巷的槐",
            author:"温叙",
            content:"老巷口的槐树又开花了，细碎的白花簌簌往下落，像那年夏天你肩上的碎雪。我们曾蹲在树下分吃一包话梅，你说槐花香里藏着整个童年。后来你搬去了高楼林立的新区，再也没回来过。如今我路过老巷，总忍不住停下脚步，风一吹，好像还能听见你那时的笑声，轻得像槐花瓣。",
            tag:"怀念",
            reads: 198,
            likes: 39,
            page: 'le3.html',
            time: Date.now() - 86400000 * 4,
            publishTime: Date.now() - 86400000 * 4,
            image:"https://tse3-mm.cn.bing.net/th/id/OIP-C.-IR5zojw4YjyquSVo7oJfQHaE8?w=251&h=180&c=7&r=0&o=5&cb=ucfimg2&dpr=1.5&pid=1.7&ucfimg=1"
        },
         {
            id: Date.now() + 5,
            title:"图书馆的灯",
            author:"晚星",
            content:"图书馆闭馆的铃声响起时，我才发现窗外已经下起了雨。抱着书站在门口发愁，身后突然递来一把格子伞。是那个总坐在靠窗位置的男生，他的袖口沾着墨水渍，笑容干净得像伞面的格子。我们并肩走在雨里，雨声淅淅沥沥，伞下的空气很安静，我却听见自己的心跳，一声比一声清晰。",
            tag:"心动",
            reads: 198,
            likes: 39,
            page: 'le4.html',
            time: Date.now() - 86400000 * 4,
            publishTime: Date.now() - 86400000 * 4,
            image:"https://tse1-mm.cn.bing.net/th/id/OIP-C.tHeDHdtv7JXsbtC-6HQHQAHaEJ?w=300&h=180&c=7&r=0&o=5&cb=ucfimg2&dpr=1.5&pid=1.7&ucfimg=1"
        }
    ],
    tree: [
        {
            id: Date.now() + 20,
            text: "今天天气很好，我想你了。",
            time: Date.now() - 500000
        },
        {
            id: Date.now() + 21,
            text: "如果思念有声音，恐怕你早已震耳欲聋。",
            time: Date.now() - 1000000
        }
    ]
};

// ========== 应用状态 ==========
const AppState = {
    // 数据
    stories: [],
    poems: [],
    tree: [],
    user: null,
    votes: new Set(),
    likes: new Set(),
    selectedPoems: [],
    
    // 点赞系统
    poemLikes: {}, // { poemId: count }
    userLikedPoems: new Set(), // 用户点赞的诗ID集合
    
    // 手账状态
    handbook: {
        currentYear: new Date().getFullYear(),
        currentMonth: new Date().getMonth() + 1,
        currentDay: new Date().getDate(),
        selectedDate: null,
        notes: {},
        selectedColor: CONFIG.DEFAULT_NOTE_COLOR
    },
    
    // 当前状态
    currentPage: 'home',
    carouselIndex: 0,
    carouselTimer: null,
    
    // 3D故事环状态
    storyRing: {
        currentRotation: 0,
        isHover: false,
        animationId: null,
        radius: CONFIG.STORY_RING_RADIUS
    },
    
    // 搜索
    searchEngine: null
};

// ========== DOM 工具函数 ==========
const DOM = {
    get: (selector) => document.querySelector(selector),
    getAll: (selector) => document.querySelectorAll(selector),
    
    // 常用元素
    elements: {
        pages: () => DOM.getAll('.page'),
        navBtns: () => DOM.getAll('.nav-btn'),
        contentContainer: () => DOM.get('.content-container'),
        searchInput: () => DOM.get('#search-input'),
        modalContainer: () => DOM.get('#modal-container'),
        carousel: () => DOM.get('#carousel'),
        navLogin: () => DOM.get('#nav-login'),
        navLogout: () => DOM.get('#nav-logout')
    },
    
    // 页面元素
    page: (id) => DOM.get(`#page-${id}`),
    
    // 创建元素
    create: (tag, className = '', content = '') => {
        const el = document.createElement(tag);
        if (className) el.className = className;
        if (content) el.innerHTML = content;
        return el;
    },
    
    // 显示/隐藏元素
    show: (element) => element.style.display = 'block',
    hide: (element) => element.style.display = 'none',
    
    // 显示/隐藏登录状态
    updateLoginState: (isLoggedIn) => {
        const navLogin = DOM.elements.navLogin();
        const navLogout = DOM.elements.navLogout();
        
        if (navLogin) navLogin.style.display = isLoggedIn ? 'none' : 'block';
        if (navLogout) navLogout.style.display = isLoggedIn ? 'block' : 'none';
    }
};

// ========== 工具函数 ==========
const Utils = {
    // 防抖函数
    debounce: (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },
    
    // 时间格式化
    timeAgo: (timestamp) => {
        const seconds = Math.floor((Date.now() - timestamp) / 1000);
        
        if (seconds < 60) return `${seconds}秒前`;
        if (seconds < 3600) return `${Math.floor(seconds / 60)}分钟前`;
        if (seconds < 86400) return `${Math.floor(seconds / 3600)}小时前`;
        if (seconds < 2592000) return `${Math.floor(seconds / 86400)}天前`;
        if (seconds < 31536000) return `${Math.floor(seconds / 2592000)}月前`;
        return `${Math.floor(seconds / 31536000)}年前`;
    },
    
    // 日期格式化
    formatDate: (date) => {
        const d = new Date(date);
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        const hours = String(d.getHours()).padStart(2, '0');
        const minutes = String(d.getMinutes()).padStart(2, '0');
        return `${year}.${month}.${day} ${hours}:${minutes}`;
    },
    
    // 安全HTML
    escapeHTML: (text) => {
        const div = document.createElement('div');
        div.textContent = text || '';
        return div.innerHTML;
    },
    
    // 生成ID
    generateId: () => Date.now().toString(36) + Math.random().toString(36).substr(2),
    
    // 日期格式化
    formatDateString: (year, month, day) => {
        return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    },
    
    // 日期显示格式化
    formatDisplayDate: (year, month, day) => {
        const weekDays = ['日', '一', '二', '三', '四', '五', '六'];
        const date = new Date(year, month - 1, day);
        return `${year}.${month}.${day} 周${weekDays[date.getDay()]}`;
    },
    
    // 获取月份天数
    getDaysInMonth: (year, month) => {
        return new Date(year, month, 0).getDate();
    },
    
    // 存储操作
    storage: {
        get: (key, defaultValue = null) => {
            try {
                const data = localStorage.getItem(key);
                return data ? JSON.parse(data) : defaultValue;
            } catch (e) {
                console.warn(`读取 ${key} 失败:`, e);
                return defaultValue;
            }
        },
        
        set: (key, value) => {
            try {
                localStorage.setItem(key, JSON.stringify(value));
            } catch (e) {
                console.warn(`保存 ${key} 失败:`, e);
            }
        }
    },
    
    // 显示通知
    showNotification: (message, type = 'info') => {
        const notification = DOM.create('div', 'notification');
        
        const colors = {
            success: 'linear-gradient(135deg, rgba(107, 142, 255, 0.9), rgba(255, 107, 203, 0.9))',
            warning: 'linear-gradient(135deg, rgba(255, 193, 7, 0.9), rgba(255, 152, 0, 0.9))',
            error: 'linear-gradient(135deg, rgba(244, 67, 54, 0.9), rgba(233, 30, 99, 0.9))',
            info: 'linear-gradient(135deg, rgba(33, 150, 243, 0.9), rgba(3, 169, 244, 0.9))'
        };
        
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${colors[type]};
            color: white;
            padding: 16px 24px;
            border-radius: 12px;
            font-weight: 600;
            z-index: 2000;
            animation: fadeInUp 0.3s ease-out, fadeOut 0.3s ease-out 2.7s forwards;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            max-width: 300px;
            word-break: break-word;
        `;
        
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 3000);
    }
};

// ========== 点赞管理系统 ==========
const LikeManager = {
    // 初始化点赞数据
    init() {
        AppState.poemLikes = Utils.storage.get(STORAGE_KEYS.POEM_LIKES, {});
        AppState.userLikedPoems = new Set(Utils.storage.get(STORAGE_KEYS.USER_LIKED_POEMS, []));
        
        // 初始化精选诗点赞数
        SELECTED_POEMS.forEach(poem => {
            if (!AppState.poemLikes[poem.id]) {
                AppState.poemLikes[poem.id] = poem.likes || 0;
            }
        });
    },
    
    // 保存点赞数据
    save() {
        Utils.storage.set(STORAGE_KEYS.POEM_LIKES, AppState.poemLikes);
        Utils.storage.set(STORAGE_KEYS.USER_LIKED_POEMS, Array.from(AppState.userLikedPoems));
    },
    
    // 点赞诗
    likePoem(poemId) {
        if (!AppState.user) {
            Utils.showNotification('请先登录后再点赞', 'warning');
            return false;
        }
        
        const isLiked = AppState.userLikedPoems.has(poemId);
        
        if (isLiked) {
            // 取消点赞
            AppState.poemLikes[poemId] = Math.max(0, (AppState.poemLikes[poemId] || 0) - 1);
            AppState.userLikedPoems.delete(poemId);
        } else {
            // 点赞
            AppState.poemLikes[poemId] = (AppState.poemLikes[poemId] || 0) + 1;
            AppState.userLikedPoems.add(poemId);
        }
        
        this.save();
        return !isLiked; // 返回新的点赞状态
    },
    
    // 获取点赞数
    getLikes(poemId) {
        return AppState.poemLikes[poemId] || 0;
    },
    
    // 检查是否已点赞
    isLiked(poemId) {
        return AppState.userLikedPoems.has(poemId);
    },
    
    // 点赞故事
    likeStory(storyId) {
        if (!AppState.user) {
            Utils.showNotification('请先登录后再点赞', 'warning');
            return false;
        }
        
        const story = AppState.stories.find(s => s.id === storyId);
        if (!story) return false;
        
        const likeKey = `story_${storyId}`;
        const isLiked = AppState.likes.has(likeKey);
        
        if (isLiked) {
            // 取消点赞
            story.likes = Math.max(0, (story.likes || 0) - 1);
            AppState.likes.delete(likeKey);
        } else {
            // 点赞
            story.likes = (story.likes || 0) + 1;
            AppState.likes.add(likeKey);
        }
        
        DataManager.saveAll();
        return !isLiked;
    },
    
    // 检查故事是否已点赞
    isStoryLiked(storyId) {
        return AppState.likes.has(`story_${storyId}`);
    }
};

// ========== 数据管理器 ==========
const DataManager = {
        init() {
        // 1. 加载本地数据
        AppState.stories = Utils.storage.get(STORAGE_KEYS.STORIES, []);
        AppState.tree    = Utils.storage.get(STORAGE_KEYS.TREE,    DEFAULT_DATA.tree);
        AppState.user    = Utils.storage.get(STORAGE_KEYS.USER,    null);
        AppState.likes   = new Set(Utils.storage.get(STORAGE_KEYS.LIKES, []));
        AppState.handbook.notes = Utils.storage.get(STORAGE_KEYS.HANDBOOK, {});

        // 2. ✅ 首次访问自动注入默认故事，保证老故事也能被 story.html 读取
        const storiesKey = STORAGE_KEYS.STORIES;
        if (!Utils.storage.get(storiesKey)) {
            const injected = DEFAULT_DATA.stories.map((s, idx) => ({
                ...s,
                id: Date.now() + idx,                       // 唯一 id
                publishTime: s.publishTime || s.time || Date.now() - 86400000 * idx,
                reads: s.reads || 0,
                likes: s.likes || 0
            }));
            Utils.storage.set(storiesKey, injected);
            AppState.stories = injected;   // 立即生效
        }

        // 3. 加载精选诗（原有）
        const savedSelectedPoems = Utils.storage.get(STORAGE_KEYS.SELECTED_POEMS, []);
        if (savedSelectedPoems.length > 0) {
            SELECTED_POEMS = savedSelectedPoems;
        }
        AppState.selectedPoems = SELECTED_POEMS;

        // 4. 其余初始化
        LikeManager.init();
        this.initSearch();
        this.updateLoginUI();

        console.log('数据加载完成，精选诗数量:', SELECTED_POEMS.length);
    },
    
    saveAll() {
        Utils.storage.set(STORAGE_KEYS.STORIES, AppState.stories);
        Utils.storage.set(STORAGE_KEYS.POEMS, AppState.poems);
        Utils.storage.set(STORAGE_KEYS.TREE, AppState.tree);
        Utils.storage.set(STORAGE_KEYS.USER, AppState.user);
        Utils.storage.set(STORAGE_KEYS.LIKES, Array.from(AppState.likes));
        Utils.storage.set(STORAGE_KEYS.SELECTED_POEMS, SELECTED_POEMS);
        Utils.storage.set(STORAGE_KEYS.HANDBOOK, AppState.handbook.notes);
        
        // 保存点赞数据
        LikeManager.save();
    },
    
    updateLoginUI() {
        const isLoggedIn = !!AppState.user;
        DOM.updateLoginState(isLoggedIn);
    },
    
    initSearch() {
        if (typeof Fuse !== 'undefined') {
            const allItems = [
                ...AppState.stories.map(s => ({ ...s, type: 'story' })),
                ...AppState.poems.map(p => ({ ...p, type: 'poem' })),
                ...SELECTED_POEMS.map(p => ({ ...p, type: 'selected_poem', content: p.lines.join(' ') }))
            ];
            
            AppState.searchEngine = new Fuse(allItems, {
                keys: [
                    { name: 'title', weight: 2 },
                    { name: 'content', weight: 1 },
                    { name: 'tag', weight: 1.5 },
                    { name: 'author', weight: 1 },
                    { name: 'lines', weight: 1 }
                ],
                threshold: 0.4,
                includeScore: true,
                minMatchCharLength: 1
            });
        }
    },
    
    exportData() {
        const data = {
            stories: AppState.stories,
            poems: AppState.poems,
            tree: AppState.tree,
            user: AppState.user,
            selectedPoems: SELECTED_POEMS,
            handbookNotes: AppState.handbook.notes,
            exportedAt: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = DOM.create('a');
        a.href = url;
        a.download = `∞ + 诗行数据-${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
        
        Utils.showNotification('数据已导出为JSON文件', 'success');
    },
    
    // 获取按发布时间排序的故事（新发在前）
    getStoriesByPublishTime() {
        return [...AppState.stories].sort((a, b) => b.publishTime - a.publishTime);
    },
    
    // 获取按点赞数排序的诗（前五名）
    getTopPoemsByLikes() {
        return [...SELECTED_POEMS]
            .sort((a, b) => LikeManager.getLikes(b.id) - LikeManager.getLikes(a.id))
            .slice(0, 5);
    },
    
    // 获取按点赞数排序的故事（前五名）
    getTopStoriesByLikes() {
        return [...AppState.stories]
            .sort((a, b) => (b.likes || 0) - (a.likes || 0))
            .slice(0, 5);
    },
    
    // 获取用户发布的诗
    getUserPoems() {
        if (!AppState.user) return [];
        return SELECTED_POEMS.filter(poem => poem.authorId === AppState.user.name);
    },
    
    // 获取用户发布的故事
    getUserStories() {
        if (!AppState.user) return [];
        return AppState.stories.filter(story => story.authorId === AppState.user.name);
    }
};

// ========== 手账管理器 ==========
const HandBookManager = {
    init() {
        // 初始化当前日期
        const today = new Date();
        AppState.handbook.currentYear = today.getFullYear();
        AppState.handbook.currentMonth = today.getMonth() + 1;
        AppState.handbook.currentDay = today.getDate();
        
        // 设置默认选中日期为今天
        const dateStr = Utils.formatDateString(
            AppState.handbook.currentYear,
            AppState.handbook.currentMonth,
            AppState.handbook.currentDay
        );
        AppState.handbook.selectedDate = dateStr;
        
        // 绑定事件
        this.bindEvents();
        
        // 渲染日历
        this.renderCalendar();
        
        // 更新日期显示
        this.updateDateDisplay();
        
        // 加载今天的便签
        this.loadNoteForDate(dateStr);
    },
    
    bindEvents() {
        // 日历导航按钮
        const prevYear = DOM.get('#prev-year');
        const prevMonth = DOM.get('#prev-month');
        const nextMonth = DOM.get('#next-month');
        const nextYear = DOM.get('#next-year');
        
        if (prevYear) prevYear.addEventListener('click', () => this.changeYear(-1));
        if (prevMonth) prevMonth.addEventListener('click', () => this.changeMonth(-1));
        if (nextMonth) nextMonth.addEventListener('click', () => this.changeMonth(1));
        if (nextYear) nextYear.addEventListener('click', () => this.changeYear(1));
        
        // 保存按钮
        const saveBtn = DOM.get('#save-note-btn');
        if (saveBtn) {
            saveBtn.addEventListener('click', () => this.saveNote());
        }
        
        // 颜色选择器
        const colorDots = DOM.getAll('#page-handbook .note-color');
        colorDots.forEach(dot => {
            dot.addEventListener('click', () => {
                // 移除所有active类
                colorDots.forEach(d => d.classList.remove('active'));
                // 添加active类到当前点击的圆点
                dot.classList.add('active');
                
                // 更新便签颜色
                const color = dot.dataset.color;
                AppState.handbook.selectedColor = color;
                const noteContent = DOM.get('#note-content');
                if (noteContent) {
                    noteContent.style.backgroundColor = color;
                }
            });
        });
    },
    
    renderCalendar() {
        const calendarGrid = DOM.get('#handbook-calendar');
        const yearSpan = DOM.get('#calendar-year');
        const monthSpan = DOM.get('#calendar-month');
        
        if (!calendarGrid || !yearSpan || !monthSpan) return;
        
        // 更新年月显示
        yearSpan.textContent = AppState.handbook.currentYear;
        monthSpan.textContent = AppState.handbook.currentMonth;
        
        // 清空日历
        calendarGrid.innerHTML = '';
        
        const year = AppState.handbook.currentYear;
        const month = AppState.handbook.currentMonth;
        
        // 获取当月第一天是星期几（0-6，0是周日）
        const firstDay = new Date(year, month - 1, 1).getDay();
        const daysInMonth = Utils.getDaysInMonth(year, month);
        
        // 获取上个月的天数
        const prevMonthDays = Utils.getDaysInMonth(year, month - 1);
        
        // 添加上个月的日期
        for (let i = 0; i < firstDay; i++) {
            const day = DOM.create('div', 'calendar-day other-month');
            day.textContent = prevMonthDays - firstDay + i + 1;
            calendarGrid.appendChild(day);
        }
        
        // 添加当月的日期
        for (let i = 1; i <= daysInMonth; i++) {
            const day = DOM.create('div', 'calendar-day');
            day.textContent = i;
            
            const dateStr = Utils.formatDateString(year, month, i);
            const todayStr = Utils.formatDateString(
                new Date().getFullYear(),
                new Date().getMonth() + 1,
                new Date().getDate()
            );
            
            // 检查是否有笔记
            if (AppState.handbook.notes[dateStr]) {
                day.classList.add('has-note');
            }
            
            // 如果是选中的日期，添加active类
            if (dateStr === AppState.handbook.selectedDate) {
                day.classList.add('active');
            }
            
            // 如果是今天但不是选中的日期，添加特殊样式
            if (dateStr === todayStr && dateStr !== AppState.handbook.selectedDate) {
                day.style.border = '1px solid var(--accent-color)';
            }
            
            day.addEventListener('click', () => this.selectDate(i));
            calendarGrid.appendChild(day);
        }
        
        // 添加下个月的日期（补齐42个格子）
        const totalCells = 42; // 6行 * 7列
        const remainingCells = totalCells - (firstDay + daysInMonth);
        
        for (let i = 1; i <= remainingCells; i++) {
            const day = DOM.create('div', 'calendar-day other-month');
            day.textContent = i;
            calendarGrid.appendChild(day);
        }
    },
    
    changeYear(delta) {
        AppState.handbook.currentYear += delta;
        this.renderCalendar();
    },
    
    changeMonth(delta) {
        AppState.handbook.currentMonth += delta;
        
        if (AppState.handbook.currentMonth > 12) {
            AppState.handbook.currentMonth = 1;
            AppState.handbook.currentYear += 1;
        } else if (AppState.handbook.currentMonth < 1) {
            AppState.handbook.currentMonth = 12;
            AppState.handbook.currentYear -= 1;
        }
        
        this.renderCalendar();
    },
    
    selectDate(day) {
        const year = AppState.handbook.currentYear;
        const month = AppState.handbook.currentMonth;
        
        const dateStr = Utils.formatDateString(year, month, day);
        AppState.handbook.selectedDate = dateStr;
        
        // 更新日期显示
        this.updateDateDisplay();
        
        // 加载该日期的便签
        this.loadNoteForDate(dateStr);
        
        // 重新渲染日历以更新选中状态
        this.renderCalendar();
    },
    
    updateDateDisplay() {
        const dateDisplay = DOM.get('#note-current-date');
        if (!dateDisplay || !AppState.handbook.selectedDate) return;
        
        const [year, month, day] = AppState.handbook.selectedDate.split('-').map(Number);
        const formattedDate = Utils.formatDisplayDate(year, month, day);
        dateDisplay.textContent = formattedDate;
    },
    
    loadNoteForDate(dateStr) {
        const noteInput = DOM.get('#note-input');
        const noteContent = DOM.get('#note-content');
        
        if (!noteInput || !noteContent) return;
        
        // 检查是否有保存的笔记
        if (AppState.handbook.notes[dateStr]) {
            const note = AppState.handbook.notes[dateStr];
            noteInput.value = note.content || '';
            noteContent.style.backgroundColor = note.color || CONFIG.DEFAULT_NOTE_COLOR;
            
            // 更新选中的颜色圆点
            this.updateSelectedColorDot(note.color || CONFIG.DEFAULT_NOTE_COLOR);
            AppState.handbook.selectedColor = note.color || CONFIG.DEFAULT_NOTE_COLOR;
        } else {
            // 没有保存的笔记，显示默认状态
            noteInput.value = '';
            noteContent.style.backgroundColor = CONFIG.DEFAULT_NOTE_COLOR;
            
            // 更新选中的颜色圆点为默认
            this.updateSelectedColorDot(CONFIG.DEFAULT_NOTE_COLOR);
            AppState.handbook.selectedColor = CONFIG.DEFAULT_NOTE_COLOR;
        }
    },
    
    updateSelectedColorDot(color) {
        const colorDots = DOM.getAll('#page-handbook .note-color');
        colorDots.forEach(dot => {
            dot.classList.remove('active');
            if (dot.dataset.color === color) {
                dot.classList.add('active');
            }
        });
    },
    
    saveNote() {
        if (!AppState.handbook.selectedDate) {
            Utils.showNotification('请先选择日期', 'warning');
            return;
        }
        
        const noteInput = DOM.get('#note-input');
        if (!noteInput) return;
        
        const content = noteInput.value.trim();
        const color = AppState.handbook.selectedColor;
        
        // 保存笔记
        AppState.handbook.notes[AppState.handbook.selectedDate] = {
            content,
            color,
            date: AppState.handbook.selectedDate,
            savedAt: Date.now()
        };
        
        // 保存到本地存储
        DataManager.saveAll();
        
        // 显示提示
        Utils.showNotification('便签已保存', 'success');
        
        // 重新渲染日历以更新标记
        this.renderCalendar();
    },
    
    // 清理旧数据（可选）
    cleanupOldNotes() {
        const oneYearAgo = Date.now() - 365 * 24 * 60 * 60 * 1000;
        const newNotes = {};
        
        Object.keys(AppState.handbook.notes).forEach(dateStr => {
            const note = AppState.handbook.notes[dateStr];
            if (note.savedAt && note.savedAt > oneYearAgo) {
                newNotes[dateStr] = note;
            }
        });
        
        AppState.handbook.notes = newNotes;
        DataManager.saveAll();
    }
};

// ========== 页面管理器 ==========
const PageManager = {
    init() {
        // 默认显示首页
        this.showPage('home');
        
        // 绑定导航按钮
        this.bindNavigation();
        
        // 初始渲染
        this.renderHome();
        this.renderStory();
        this.renderArena();
        this.renderHealing();
        this.renderMySpace();
    },
    
    showPage(pageId) {
        // 更新当前页面
        AppState.currentPage = pageId;
        
        // 隐藏所有页面
        DOM.elements.pages().forEach(page => {
            page.classList.remove('active');
        });
        
        // 显示目标页面
        const targetPage = DOM.page(pageId);
        if (targetPage) {
            targetPage.classList.add('active');
            
            // 滚动到顶部
            window.scrollTo({ top: 0, behavior: 'smooth' });
            
            // 页面特定操作
            switch (pageId) {
                case 'home':
                    Carousel.start();
                    // 重新渲染首页内容
                    this.renderHome();
                    break;
                case 'arena':
                    // 更新诗作显示
                    this.renderSelectedPoemsGrid();
                    break;
                case 'storypoem':
                    // 渲染诗名为爱页面
                    this.renderStoryPoem();
                    break;
                case 'handbook':
                    // 初始化手账页面
                    this.renderHandbook();
                    break;
            }
        }
        
        // 更新导航按钮状态
        DOM.elements.navBtns().forEach(btn => {
            btn.classList.toggle('active', btn.dataset.page === pageId);
        });
    },
    
    bindNavigation() {
        // 导航按钮点击
        DOM.elements.navBtns().forEach(btn => {
            btn.addEventListener('click', () => {
                const page = btn.dataset.page;
                if (page) {
                    this.showPage(page);
                }
            });
        });
        
        // Logo点击返回首页
        const logo = DOM.get('.logo-container');
        if (logo) {
            logo.addEventListener('click', () => this.showPage('home'));
        }
    },
    
    // 手账页面渲染
    renderHandbook() {
        // 初始化手账管理器
        HandBookManager.init();
    },
    
    // 首页渲染
    renderHome() {
        const featuredContainer = DOM.get('#home-featured');
        if (!featuredContainer) return;
        
        // 清空容器
        featuredContainer.innerHTML = '';
        
        // 获取按发布时间排序的故事（新发在前）
        const sortedStories = DataManager.getStoriesByPublishTime().slice(0, 100);
        
        if (sortedStories.length === 0) {
            featuredContainer.innerHTML = `
                <div class="card text-center">
                    <h3>✨ 暂无精选故事</h3>
                    <p class="muted mt-10">快来分享你的第一个故事吧！</p>
                    <button class="btn gradient-btn mt-20" onclick="App.openStoryModal()">分享故事</button>
                </div>
            `;
            return;
        }
        
        sortedStories.forEach((story, index) => {
            const card = DOM.create('div', 'card');
            // 所有故事卡片阅读按钮跳转到初遇.html
            const targetUrl = story.page || '初遇.html'; // 兜底防止未定义
            
            const preview = story.content.length > 100 
                ? story.content.substring(0, 100) + '...'
                : story.content;
            
            card.innerHTML = `
                ${story.image ? `<img src="${story.image}" alt="${Utils.escapeHTML(story.title)}" style="width:100%;height:180px;object-fit:cover;border-radius:12px;margin-bottom:16px;">` : ''}
                <h3 style="margin-bottom:8px;">${Utils.escapeHTML(story.title)}</h3>
                <p class="muted" style="margin-bottom:12px;">${Utils.escapeHTML(preview)}</p>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;">
                    <div>
                        <span class="tag">${Utils.escapeHTML(story.tag)}</span>
                        <div class="muted" style="font-size:12px;margin-top:4px;">
                            ${Utils.escapeHTML(story.author)} · ${Utils.timeAgo(story.publishTime)}
                        </div>
                    </div>
                    <button class="btn secondary" onclick="location.href='story.html?id=${story.id}'">阅读</button>
                </div>
            `;
            
            featuredContainer.appendChild(card);
        });
    },
    
    // 故事馆渲染
    renderStory() {
        const storyList = DOM.get('#story-list');
        if (!storyList) return;
        
        storyList.innerHTML = '';
        
        // 获取筛选值
        const filter = DOM.get('#story-filter');
        const filterValue = filter ? filter.value : '';
        
        // 筛选故事
        let filteredStories = DataManager.getStoriesByPublishTime(); // 按发布时间排序
        if (filterValue) {
            filteredStories = filteredStories.filter(story => story.tag === filterValue);
        }
        
        if (filteredStories.length === 0) {
            storyList.innerHTML = `
                <div class="card text-center">
                    <h3>📝 暂无故事</h3>
                    <p class="muted mt-10">${filterValue ? `没有找到"${filterValue}"标签的故事` : '还没有故事，快来分享吧！'}</p>
                    <button class="btn gradient-btn mt-20" onclick="App.openStoryModal()">写下第一个故事</button>
                </div>
            `;
            return;
        }
        
        filteredStories.forEach(story => {
            const card = DOM.create('div', 'card story-item');
            
            const preview = story.content.length > 140 
                ? story.content.substring(0, 140) + '...'
                : story.content;
            
            card.innerHTML = `
                <h3 style="margin-bottom:12px;">${Utils.escapeHTML(story.title)}</h3>
                <p class="muted" style="margin-bottom:16px;line-height:1.6;">${Utils.escapeHTML(preview)}</p>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;">
                    <div>
                        <span class="tag">${Utils.escapeHTML(story.tag)}</span>
                        <div class="muted" style="font-size:12px;margin-top:4px;">
                            by ${Utils.escapeHTML(story.author)} · ${Utils.timeAgo(story.publishTime)}
                        </div>
                    </div>
                   <button class="btn secondary" onclick="location.href='story.html?id=${story.id}'">阅读</button>
                </div>
            `;
            
            storyList.appendChild(card);
        });
    },
    
    // 诗擂台渲染（精选诗网格）
    renderSelectedPoemsGrid() {
        const poemGrid = DOM.get('#poem-grid-new');
        if (!poemGrid) return;
        
        poemGrid.innerHTML = '';
        
        // 获取所有精选诗，按发布时间排序（最新在前）
        const sortedPoems = [...SELECTED_POEMS].sort((a, b) => b.publishTime - a.publishTime);
        
        sortedPoems.forEach(poem => {
            const likes = LikeManager.getLikes(poem.id);
            const liked = LikeManager.isLiked(poem.id);
            const card = DOM.create('div', 'poem-card-grid');
            card.innerHTML = `
                <pre style="margin:0; white-space:pre-wrap; text-align:center; flex:1; display:flex; align-items:center; justify-content:center;">${Utils.escapeHTML(poem.lines.join('\n'))}</pre>
                <div class="card-footer" style="display:flex; justify-content:space-between; align-items:center; margin-top:auto; padding-top:8px; border-top:1px solid var(--border-light);">
                    <div>
                        <span class="title-author">${Utils.escapeHTML(poem.title)} · ${Utils.escapeHTML(poem.author)}</span>
                        <div class="publish-time">${Utils.formatDate(poem.publishTime)}</div>
                    </div>
                    <div class="like-section" style="display:flex; align-items:center; gap:6px;">
                        <span class="like-count">${likes}</span>
                        <button class="like-btn ${liked ? 'liked' : ''}" data-id="${poem.id}" style="background:none; border:none; cursor:pointer; font-size:20px; color:#fff;">
                            ${liked ? '❤' : '🤍'}
                        </button>
                    </div>
                </div>
            `;
            poemGrid.appendChild(card);
        });
        
        // 绑定点赞事件
        this.bindPoemLikeEvents();
    },
    
    // 绑定诗点赞事件
    bindPoemLikeEvents() {
        const likeBtns = DOM.getAll('.like-btn');
        likeBtns.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                const poemId = parseInt(this.dataset.id);
                App.likePoem(poemId, this);
            });
        });
    },
    
    // 诗名为爱页面渲染
    renderStoryPoem() {
        // 渲染3D悬停诗歌相册
        this.render3DPoemStage();
        
        // 渲染3D环形故事相册
        this.render3DStoryRing();
    },
    
    // 3D悬停诗歌相册渲染
    render3DPoemStage() {
        const stage = document.getElementById('poem-3d-stage');
        if (!stage) return;
        
        stage.innerHTML = '';
        
        // 获取点赞最多的前5首诗歌
        const topPoems = DataManager.getTopPoemsByLikes();
        
        if (topPoems.length === 0) {
            stage.innerHTML = `
                <div class="card text-center" style="width: 100%; padding: 40px;">
                    <h3>📝 暂无诗歌</h3>
                    <p class="muted mt-10">快去投稿你的三行情诗吧！</p>
                </div>
            `;
            return;
        }
        
        // 按点赞数从高到低排序，左高右低
        topPoems.forEach((poem, index) => {
            const likes = LikeManager.getLikes(poem.id);
            const liked = LikeManager.isLiked(poem.id);
            
            const box = DOM.create('div', 'poem-box');
            box.style.zIndex = topPoems.length - index;
            
            box.innerHTML = `
                <div class="poem-card-3d">
                    <pre>${Utils.escapeHTML(poem.lines.join('\n'))}</pre>
                    <div class="card-footer-3d">
                        <div class="title-author">
                            ${Utils.escapeHTML(poem.title)} · ${Utils.escapeHTML(poem.author)}
                            <span class="emoji">${poem.emoji}</span>
                            <div class="muted" style="font-size:12px;margin-top:4px;">${Utils.timeAgo(poem.publishTime)}</div>
                        </div>
                        <div class="vote-section-3d">
                            <span class="vote-count">${likes}</span>
                            <button class="like-btn ${liked ? 'liked' : ''}" data-id="${poem.id}" style="background:none; border:none; cursor:pointer; font-size:20px; color:#fff;">
                                ${liked ? '❤' : '🤍'}
                            </button>
                        </div>
                    </div>
                </div>
            `;
            
            stage.appendChild(box);
        });
        
        // 绑定点赞事件
        this.bindPoemLikeEvents();
    },
    
    // 3D环形故事相册渲染
    render3DStoryRing() {
        const track = document.getElementById('story-ring-track');
        const container = document.getElementById('story-ring-container');
        if (!track || !container) return;
        
        track.innerHTML = '';
        
        // 获取点赞最多的前5个故事
        const topStories = DataManager.getTopStoriesByLikes();
        
        if (topStories.length === 0) {
            container.innerHTML = `
                <div class="card text-center" style="width: 100%; padding: 40px;">
                    <h3>📚 暂无故事</h3>
                    <p class="muted mt-10">快去分享你的故事吧！</p>
                </div>
            `;
            return;
        }
        
        const total = topStories.length;
        const degStep = 360 / total;
        
        topStories.forEach((story, i) => {
            const col = DOM.create('div', 'story-col');
            const angle = degStep * i;
            col.style.transform = `rotateY(${angle}deg) translateZ(${AppState.storyRing.radius}px)`;
            
            const preview = story.content.length > 120 
                ? story.content.substring(0, 120) + '…' 
                : story.content;
            
            col.innerHTML = `
                ${story.image ? `<img src="${story.image}" alt="${Utils.escapeHTML(story.title)}">` : '<div style="height:200px;background:rgba(255,255,255,0.1);border-radius:12px;margin-bottom:12px;"></div>'}
                <h4>${Utils.escapeHTML(story.title)}</h4>
                <div class="preview">${Utils.escapeHTML(preview)}</div>
                <div class="meta">
                    <span class="tag">${Utils.escapeHTML(story.tag)}</span>
                    <span>❤ ${story.likes || 0} · ${Utils.timeAgo(story.publishTime)}</span>
                </div>
                <div style="text-align:right;margin-top:10px;">
                    <button class="btn secondary" onclick="location.href='story.html?id=${story.id}'">阅读</button>
                </div>
            `;
            
            track.appendChild(col);
        });
        
        // 初始化旋转动画
        this.initStoryRingAnimation();
    },
    
    // 初始化故事环动画
    initStoryRingAnimation() {
        const track = document.getElementById('story-ring-track');
        const container = document.getElementById('story-ring-container');
        
        if (!track || !container) return;
        
        // 停止之前的动画
        if (AppState.storyRing.animationId) {
            cancelAnimationFrame(AppState.storyRing.animationId);
        }
        
        // 鼠标悬停控制
        container.addEventListener('mouseenter', () => {
            AppState.storyRing.isHover = true;
        });
        
        container.addEventListener('mouseleave', () => {
            AppState.storyRing.isHover = false;
        });
        
        // 动画循环
        const animate = () => {
            if (!AppState.storyRing.isHover) {
                AppState.storyRing.currentRotation += CONFIG.STORY_RING_SPEED;
                track.style.transform = `rotateY(${AppState.storyRing.currentRotation}deg)`;
            }
            AppState.storyRing.animationId = requestAnimationFrame(animate);
        };
        
        animate();
    },
    
    // 诗擂台渲染（原有诗作）
    renderArena() {
        const poemList = DOM.get('#poem-list');
        if (!poemList) return;
        
        poemList.innerHTML = '';
        
        // 按票数排序
        const sortedPoems = [...AppState.poems].sort((a, b) => (b.likes || 0) - (a.likes || 0));
        
        if (sortedPoems.length === 0) {
            poemList.innerHTML = `
                <div class="card text-center">
                    <h3>✍️ 暂无诗作</h3>
                    <p class="muted mt-10">快来投稿你的三行情诗吧！</p>
                    <button class="btn gradient-btn mt-20" onclick="App.openPoemModal()">投稿第一首诗</button>
                </div>
            `;
            return;
        }
        
        sortedPoems.forEach(poem => {
            const card = DOM.create('div', 'card poem-card');
            
            const poemText = poem.lines.join('<br>');
            
            card.innerHTML = `
                <pre style="font-family:'Ma Shan Zheng', cursive;font-size:18px;line-height:1.8;margin:0 0 16px 0;white-space:pre-wrap;">${Utils.escapeHTML(poem.lines.join('\n'))}</pre>
                <div style="display:flex;justify-content:space-between;align-items:center;">
                    <div class="muted" style="font-size:14px;">
                        by ${Utils.escapeHTML(poem.author || '匿名')}
                    </div>
                    <button class="btn gradient-btn small" onclick="App.votePoem(${poem.id})" ${isVoted ? 'disabled' : ''}>
                        ${isVoted ? '已投票' : '投票'} (${poem.likes || 0})
                    </button>
                </div>
            `;
            
            poemList.appendChild(card);
        });
    },
    
    // 疗愈角渲染
    renderHealing() {
        // 树洞列表
        const treeList = DOM.get('#tree-list');
        if (treeList) {
            treeList.innerHTML = '';
            
            if (AppState.tree.length === 0) {
                treeList.innerHTML = '<p class="muted text-center">还没有人倾诉心声，你可以成为第一个</p>';
            } else {
                AppState.tree.slice(0, 8).forEach(item => {
                    const card = DOM.create('div', 'card tree-item');
                    card.innerHTML = `
                        <p style="margin-bottom:8px;">${Utils.escapeHTML(item.text)}</p>
                        <div class="muted" style="font-size:12px;text-align:right;">${Utils.timeAgo(item.time)}</div>
                    `;
                    treeList.appendChild(card);
                });
            }
        }
        
        // 经典诗词
        const classicPoems = DOM.get('#classic-poems');
        if (classicPoems) {
            classicPoems.innerHTML = '';
            
            CLASSIC_POEMS.forEach((poem, index) => {
                const item = DOM.create('div', 'poem-item');
                item.innerHTML = `
                    <div style="display:flex;justify-content:space-between;align-items:flex-start;">
                        <div>
                            <div style="font-weight:600;margin-bottom:4px;">${Utils.escapeHTML(poem.title)}</div>
                            <div class="muted" style="font-size:12px;">${Utils.escapeHTML(poem.author)}《${Utils.escapeHTML(poem.work)}》</div>
                        </div>
                        <span class="tag">${poem.tags[0]}</span>
                    </div>
                    <p class="muted" style="margin-top:8px;font-size:13px;line-height:1.5;">
                        ${Utils.escapeHTML(poem.lines.slice(0, 2).join(' '))}...
                    </p>
                `;
                
                item.addEventListener('click', () => App.showPoemDetail(poem));
                classicPoems.appendChild(item);
            });
        }
        
        // 在线诗词
        const onlinePoems = DOM.get('#online-poems');
        if (onlinePoems) {
            onlinePoems.innerHTML = '<p class="muted text-center">点击"刷新诗词"获取在线诗语</p>';
        }
    },
    
    // 个人空间渲染
    renderMySpace() {
        const user = AppState.user;
        
        // 用户信息
        const userName = DOM.get('#user-name');
        const userBio = DOM.get('#user-bio');
        const userAvatar = DOM.get('#user-avatar');
        const loginBtn = DOM.get('#login-profile');
        const logoutBtn = DOM.get('#logout-profile');
        const editBioHint = DOM.get('#edit-bio-hint');
        const bioInput = DOM.get('#bio-input');
        
        if (user) {
            if (userName) userName.textContent = user.name;
            if (userBio) userBio.textContent = user.bio || '写下你的诗意故事';
            if (userAvatar) userAvatar.src = user.avatar || CONFIG.DEFAULT_AVATAR;
            if (loginBtn) loginBtn.style.display = 'none';
            if (logoutBtn) logoutBtn.style.display = 'block';
            if (editBioHint) editBioHint.style.display = 'block';
            if (bioInput) bioInput.style.display = 'none';
            
            // 绑定个性签名编辑
            if (editBioHint) {
                editBioHint.onclick = () => {
                    editBioHint.style.display = 'none';
                    if (bioInput) {
                        bioInput.value = user.bio || '';
                        bioInput.style.display = 'block';
                        bioInput.focus();
                        
                        // 绑定失去焦点事件
                        bioInput.onblur = () => {
                            const newBio = bioInput.value.trim();
                            if (newBio !== user.bio) {
                                user.bio = newBio;
                                DataManager.saveAll();
                                if (userBio) userBio.textContent = newBio || '写下你的诗意故事';
                                Utils.showNotification('个性签名已更新', 'success');
                            }
                            editBioHint.style.display = 'block';
                            bioInput.style.display = 'none';
                        };
                        
                        // 绑定回车键事件
                        bioInput.onkeydown = (e) => {
                            if (e.key === 'Enter') {
                                e.preventDefault();
                                bioInput.blur();
                            }
                        };
                    }
                };
            }
            
            // 统计数据
            const myStories = DataManager.getUserStories();
            const myPoems = DataManager.getUserPoems();
            const myLikes = myStories.reduce((sum, story) => sum + (story.likes || 0), 0) +
                           myPoems.reduce((sum, poem) => sum + LikeManager.getLikes(poem.id), 0);
            
            const storiesCount = DOM.get('#my-stories-count');
            const poemsCount = DOM.get('#my-poems-count');
            const likesCount = DOM.get('#my-likes-count');
            
            if (storiesCount) storiesCount.textContent = myStories.length;
            if (poemsCount) poemsCount.textContent = myPoems.length;
            if (likesCount) likesCount.textContent = myLikes;
            
            // 我的故事列表
            const myStoriesList = DOM.get('#my-stories-list');
            if (myStoriesList) {
                myStoriesList.innerHTML = '';
                
                if (myStories.length === 0) {
                    myStoriesList.innerHTML = '<p class="muted text-center">还没有发布过故事</p>';
                } else {
                    myStories.slice(0, 5).forEach(story => {
                        const item = DOM.create('div', 'story-item');
                        item.innerHTML = `
                            <div style="display:flex;justify-content:space-between;align-items:center;padding:12px;background:rgba(255,255,255,0.05);border-radius:12px;margin-bottom:8px;">
                                <div>
                                    <div style="font-weight:600;">${Utils.escapeHTML(story.title)}</div>
                                    <div class="muted" style="font-size:12px;margin-top:2px;">
                                        ${Utils.escapeHTML(story.tag)} · ${Utils.timeAgo(story.publishTime)}
                                    </div>
                                </div>
                              <button class="btn secondary" onclick="location.href='story.html?id=${story.id}'">阅读</button>
                            </div>
                        `;
                        myStoriesList.appendChild(item);
                    });
                }
            }
            
            // 我的诗作列表
            const myPoemsList = DOM.get('#my-poems-list');
            if (myPoemsList) {
                myPoemsList.innerHTML = '';
                
                if (myPoems.length === 0) {
                    myPoemsList.innerHTML = '<p class="muted text-center">还没有发布过诗作</p>';
                } else {
                    myPoems.slice(0, 100).forEach(poem => {
                        const likes = LikeManager.getLikes(poem.id);
                        const item = DOM.create('div', 'poem-item');
                        item.innerHTML = `
                            <div style="display:flex;justify-content:space-between;align-items:center;padding:12px;background:rgba(255,255,255,0.05);border-radius:12px;margin-bottom:8px;">
                                <div>
                                    <pre style="margin:0;font-size:13px;white-space:pre-wrap;">${Utils.escapeHTML(poem.lines.join('\n'))}</pre>
                                    <div class="muted" style="font-size:12px;margin-top:4px;">
                                        ❤ ${likes} · ${Utils.timeAgo(poem.publishTime)}
                                    </div>
                                </div>
                                <button class="btn gradient-btn small" onclick="App.likePoem(${poem.id})">点赞</button>
                            </div>
                        `;
                        myPoemsList.appendChild(item);
                    });
                }
            }
        } else {
            // 未登录状态
            if (userName) userName.textContent = '未登录';
            if (userBio) userBio.textContent = '登录后可管理投稿';
            if (userAvatar) userAvatar.src = CONFIG.DEFAULT_AVATAR;
            if (loginBtn) loginBtn.style.display = 'block';
            if (logoutBtn) logoutBtn.style.display = 'none';
            if (editBioHint) editBioHint.style.display = 'none';
            if (bioInput) bioInput.style.display = 'none';
            
            // 清空统计数据
            const storiesCount = DOM.get('#my-stories-count');
            const poemsCount = DOM.get('#my-poems-count');
            const likesCount = DOM.get('#my-likes-count');
            
            if (storiesCount) storiesCount.textContent = '0';
            if (poemsCount) poemsCount.textContent = '0';
            if (likesCount) likesCount.textContent = '0';
            
            // 清空列表
            const myStoriesList = DOM.get('#my-stories-list');
            const myPoemsList = DOM.get('#my-poems-list');
            
            if (myStoriesList) myStoriesList.innerHTML = '<p class="muted text-center">请先登录查看你的投稿</p>';
            if (myPoemsList) myPoemsList.innerHTML = '<p class="muted text-center">请先登录查看你的投稿</p>';
        }
    }
};

// ========== 轮播图管理器 ==========
const Carousel = {
    init() {
        const carousel = DOM.elements.carousel();
        if (!carousel) return;
        
        const slidesContainer = carousel.querySelector('.slides-container');
        const dotsContainer = carousel.querySelector('.carousel-dots');
        
        if (!slidesContainer || !dotsContainer) return;
        
        // 清空容器
        slidesContainer.innerHTML = '';
        dotsContainer.innerHTML = '';
        
        // 创建轮播项
        CAROUSEL_DATA.forEach((slide, index) => {
            // 创建slide
            const slideEl = DOM.create('div', 'slide');
            if (index === 0) slideEl.classList.add('active');
            
            slideEl.innerHTML = `
                <img src="${slide.url}" alt="${slide.alt}" loading="lazy" 
                     style="cursor:pointer;width:100%;height:100%;object-fit:cover;">
                <div style="position:absolute;bottom:0;left:0;right:0;padding:20px;background:linear-gradient(to top, rgba(0,0,0,0.8), transparent);color:white;border-radius:0 0 16px 16px;">
                    <h3 style="margin:0 0 8px 0;">${Utils.escapeHTML(slide.title)}</h3>
                    <p style="margin:0;opacity:0.9;">${Utils.escapeHTML(slide.desc)}</p>
                </div>
            `;
            
            // 点击图片切换到下一张
            slideEl.addEventListener('click', () => {
                Carousel.next();
            });
            
            slidesContainer.appendChild(slideEl);
            
            // 创建dot
            const dot = DOM.create('button', 'carousel-dot');
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => Carousel.goTo(index));
            dotsContainer.appendChild(dot);
        });
        
        // 隐藏控制按钮（去掉左右三角按键）
        const controls = carousel.querySelector('.carousel-controls');
        if (controls) controls.style.display = 'none';
        
        // 开始自动播放
        this.start();
    },
    
    start() {
        if (AppState.carouselTimer) clearInterval(AppState.carouselTimer);
        
        AppState.carouselTimer = setInterval(() => {
            Carousel.next();
        }, CONFIG.CAROUSEL_INTERVAL);
    },
    
    stop() {
        if (AppState.carouselTimer) {
            clearInterval(AppState.carouselTimer);
            AppState.carouselTimer = null;
        }
    },
    
    next() {
        const nextIndex = (AppState.carouselIndex + 1) % CAROUSEL_DATA.length;
        this.goTo(nextIndex);
    },
    
    prev() {
        const prevIndex = (AppState.carouselIndex - 1 + CAROUSEL_DATA.length) % CAROUSEL_DATA.length;
        this.goTo(prevIndex);
    },
    
    goTo(index) {
        const carousel = DOM.elements.carousel();
        if (!carousel) return;
        
        const slides = carousel.querySelectorAll('.slide');
        const dots = carousel.querySelectorAll('.carousel-dot');
        
        if (slides.length === 0 || dots.length === 0) return;
        
        // 移除当前active
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        // 设置新的active
        if (slides[index]) slides[index].classList.add('active');
        if (dots[index]) dots[index].classList.add('active');
        
        // 更新索引
        AppState.carouselIndex = index;
        
        // 重置定时器
        this.start();
    }
};

// ========== 三行情诗卡片轮播组件 ==========
const PoemCarousel = {
    init() {
        const track = document.getElementById('poem-track');
        if (!track) return;
        
        track.innerHTML = '';
        
        // 获取所有精选诗，按发布时间排序
        const sortedPoems = [...SELECTED_POEMS].sort((a, b) => b.publishTime - a.publishTime);
        
        // 特殊排序：最新发布在最左，第二新在左二，第三早（最旧）在中，第四早在右二，第五早（第二旧）在最右
        // 因为轮播是中间显示当前，左右各显示几张
        // 我们重新排列数组以适应这个需求
        const carouselPoems = this.getCarouselOrder(sortedPoems);
        
        carouselPoems.forEach((poem, i) => {
            const card = document.createElement('div');
            card.className = 'poem-card-carousel';
            const likes = LikeManager.getLikes(poem.id);
            const liked = LikeManager.isLiked(poem.id);
            
            card.innerHTML = `
                <pre>${Utils.escapeHTML(poem.lines.join('\n'))}</pre>
                <div class="card-footer">
                    <div>
                        <span class="title-author">${Utils.escapeHTML(poem.title)} · ${Utils.escapeHTML(poem.author)}</span>
                        <div class="publish-time">${Utils.formatDate(poem.publishTime)}</div>
                    </div>
                    <div style="display:flex;align-items:center;gap:8px;">
                        <span class="vote-count">${likes}</span>
                        <button class="like-btn ${liked ? 'liked' : ''}" data-id="${poem.id}" style="background:none; border:none; cursor:pointer; font-size:20px; color:#fff;">
                            ${liked ? '❤' : '🤍'}
                        </button>
                    </div>
                </div>
            `;
            card.dataset.index = i;
            track.appendChild(card);
        });
        
        let currentIndex = Math.floor(carouselPoems.length / 2); // 初始居中显示

        const updateCards = () => {
            const cards = track.getElementsByClassName('poem-card-carousel');
            Array.from(cards).forEach((card, i) => {
                // 清除所有位置类
                card.classList.remove(...Array.from(card.classList)
                .filter(c => c.startsWith('left-') || c.startsWith('right-') || c === 'active'));
                const diff = i - currentIndex;
                if (diff === 0) card.classList.add('active');
                else if (diff < 0) card.classList.add(`left-${Math.abs(diff)}`);
                else if (diff > 0) card.classList.add(`right-${diff}`);
            });
        };

        const goTo = (index) => {
            if (index < 0 || index >= carouselPoems.length) return;
            currentIndex = index;
            updateCards();
        };

        document.getElementById('poem-prev')?.addEventListener('click', () => goTo(currentIndex - 1));
        document.getElementById('poem-next')?.addEventListener('click', () => goTo(currentIndex + 1));

        updateCards(); // 初始化显示
        
        // 绑定点赞事件
        const likeBtns = track.querySelectorAll('.like-btn');
        likeBtns.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                const poemId = parseInt(this.dataset.id);
                App.likePoem(poemId, this);
            });
        });
    },
    
    // 获取轮播顺序：最新发布在最左，第二新在左二，第三早（最旧）在中，第四早在右二，第五早（第二旧）在最右
getCarouselOrder(poems) {
    const MAX_DISPLAY = 25;
    
    if (poems.length <= 5) {
        return poems.length === 5 ? [
            poems[0], poems[1], poems[4], poems[3], poems[2]
        ] : poems;
    }
    
    const displayPoems = poems.slice(0, MAX_DISPLAY);
    const result = [displayPoems[0], displayPoems[1]];
    
    for (let i = displayPoems.length - 1; i >= 2; i--) {
        result.push(displayPoems[i]);
    }
    
    return result;
}
};

// ========== 模态框管理器 ==========
const Modal = {
    show(content, options = {}) {
        const modalContainer = DOM.elements.modalContainer();
        if (!modalContainer) return null;
        
        // 清空容器
        modalContainer.innerHTML = '';
        
        // 创建模态框
        const backdrop = DOM.create('div', 'modal-backdrop');
        const modal = DOM.create('div', 'modal-content');
        modal.innerHTML = content;
        
        backdrop.appendChild(modal);
        modalContainer.appendChild(backdrop);
        
        // 点击背景关闭
        if (options.closeOnBackdrop !== false) {
            backdrop.addEventListener('click', (e) => {
                if (e.target === backdrop) {
                    this.close();
                }
            });
        }
        
        // ESC键关闭
        const escHandler = (e) => {
            if (e.key === 'Escape') {
                this.close();
                document.removeEventListener('keydown', escHandler);
            }
        };
        document.addEventListener('keydown', escHandler);
        
        return { backdrop, modal };
    },
    
    close() {
        const modalContainer = DOM.elements.modalContainer();
        if (modalContainer) {
            modalContainer.innerHTML = '';
        }
    }
};

// ========== 应用主入口 ==========
const App = {
    // 初始化
    init() {
        console.log('∞ + 诗行正在启动...');
        
        // 初始化数据
        DataManager.init();
        
        // 初始化页面
        PageManager.init();
        
        // 初始化轮播图
        Carousel.init();
        
        // 绑定事件
        this.bindEvents();
        
        // 生成星星
        this.generateStars();
        
        // 渲染首页内容
        PageManager.renderHome();

        // 初始化三行情诗卡片轮播
        if (document.getElementById('poem-track')) {
            PoemCarousel.init();
        }

        // 渲染精选诗网格
        PageManager.renderSelectedPoemsGrid();

        console.log('∞ + 诗行已就绪！');
    },
    
    // 生成星空
    generateStars() {
        const starsContainer = document.getElementById('stars');
        if (!starsContainer || starsContainer.children.length > 0) return;
        
        const colors = [
            '#ffd1dc', '#f8bbd0', '#e1bee7', '#d1c4e9',
            '#c5cae9', '#f3e5f5', '#ffccdd', '#ffebee'
        ];
        
        for (let i = 0; i < CONFIG.STAR_COUNT; i++) {
            const star = document.createElement('div');
            star.classList.add('star');
            
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            const size = Math.random() * 1.8 + 0.3;
            const duration = Math.random() * 5 + 2;
            const color = colors[Math.floor(Math.random() * colors.length)];
            
            star.style.left = `${x}%`;
            star.style.top = `${y}%`;
            star.style.width = `${size}px`;
            star.style.height = `${size}px`;
            star.style.backgroundColor = color;
            star.style.setProperty('--duration', `${duration}s`);
            
            starsContainer.appendChild(star);
        }
    },
    
    // 绑定事件
    bindEvents() {
        // 搜索框
        const searchInput = DOM.elements.searchInput();
        if (searchInput) {
            // 实时搜索
            searchInput.addEventListener('input', Utils.debounce((e) => {
                const query = e.target.value.trim();
                if (query.length === 0) {
                    const searchResults = document.getElementById('search-results');
                    if (searchResults) searchResults.classList.remove('active');
                    return;
                }
                
                this.showSimpleSearchResults(query);
            }, 300));
            
            // Enter键搜索
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    const query = searchInput.value.trim();
                    if (query) {
                        this.performSearch(query);
                        const searchResults = document.getElementById('search-results');
                        if (searchResults) searchResults.classList.remove('active');
                    }
                }
            });
        }
        
        // 点击外部关闭搜索结果
        document.addEventListener('click', (e) => {
            const searchInput = DOM.elements.searchInput();
            const searchResults = document.getElementById('search-results');
            
            if (searchInput && searchResults && 
                !searchInput.contains(e.target) && 
                !searchResults.contains(e.target)) {
                searchResults.classList.remove('active');
            }
        });
        
        // 登录按钮
        const loginBtn = DOM.get('#nav-login');
        const loginProfileBtn = DOM.get('#login-profile');
        
        if (loginBtn) loginBtn.addEventListener('click', () => this.login());
        if (loginProfileBtn) loginProfileBtn.addEventListener('click', () => this.login());

        // 登出按钮
        const navLogoutBtn = DOM.get('#nav-logout');
        const profileLogoutBtn = DOM.get('#logout-profile');

        if (navLogoutBtn) {
            navLogoutBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.logout();
            });
        }
        if (profileLogoutBtn) {
            profileLogoutBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.logout();
            });
        }
        
        // 分享故事按钮
        const storyModalBtn = DOM.get('#open-story-modal');
        if (storyModalBtn) storyModalBtn.addEventListener('click', () => this.openStoryModal());
        
        // 投稿诗作按钮
        const poemModalBtn = DOM.get('#open-poem-modal');
        if (poemModalBtn) poemModalBtn.addEventListener('click', () => this.openPoemModal());
        
        // 添加我的故事按钮
        const addMyStoryBtn = DOM.get('#add-my-story');
        if (addMyStoryBtn) {
            addMyStoryBtn.addEventListener('click', () => {
                if (!AppState.user) {
                    Utils.showNotification('请先登录后再发布故事', 'warning');
                    return;
                }
                this.openStoryModal();
            });
        }
        
        // 添加我的诗作按钮
        const addMyPoemBtn = DOM.get('#add-my-poem');
        if (addMyPoemBtn) {
            addMyPoemBtn.addEventListener('click', () => {
                if (!AppState.user) {
                    Utils.showNotification('请先登录后再发布诗作', 'warning');
                    return;
                }
                this.openPoemModal();
            });
        }
        
        // 树洞发布按钮
        const postTreeBtn = DOM.get('#post-tree');
        if (postTreeBtn) postTreeBtn.addEventListener('click', () => this.postToTree());
        
        // 树洞输入框
        const treeInput = DOM.get('#tree-input');
        if (treeInput) {
            treeInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' && e.ctrlKey) {
                    this.postToTree();
                }
            });
        }
        
        // 故事筛选器
        const storyFilter = DOM.get('#story-filter');
        if (storyFilter) {
            storyFilter.addEventListener('change', () => PageManager.renderStory());
        }
        
        // 刷新在线诗词
        const refreshBtn = DOM.get('#refresh-online');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => this.refreshOnlinePoems());
        }
        
        // 页面切换时停止轮播
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                Carousel.stop();
            } else if (AppState.currentPage === 'home') {
                Carousel.start();
            }
        });
        
        // 诗名为爱页面投稿按钮
        const storyPoemModalBtn = document.getElementById('open-storypoem-modal');
        if (storyPoemModalBtn) {
            storyPoemModalBtn.addEventListener('click', () => this.openStoryPoemModal());
        }
        
        // 诗名为爱页面投稿弹窗事件
        const storyPoemModal = document.getElementById('storypoem-modal');
        if (storyPoemModal) {
            // 投稿类型切换
            const typeBtns = storyPoemModal.querySelectorAll('.post-type-btn');
            typeBtns.forEach(btn => {
                btn.addEventListener('click', function() {
                    typeBtns.forEach(b => b.classList.remove('active'));
                    this.classList.add('active');
                });
            });
            
            // 提交按钮
            const submitBtn = storyPoemModal.querySelector('#submit-storypoem-btn');
            if (submitBtn) {
                submitBtn.addEventListener('click', () => this.submitStoryPoemPost());
            }
        }
    },
    
    // ========== 功能方法 ==========
    
    // 登录
    login() {
        const name = prompt('请输入你的诗意昵称（2-10个字符）');
        if (!name || name.length < 2 || name.length > 10) {
            Utils.showNotification('昵称长度应为2-10个字符', 'warning');
            return;
        }
        
        const avatar = prompt('头像 URL（可选，留空使用默认头像）') || '';
        const bio = prompt('个人简介（可选，留空使用默认）') || '';
        
        AppState.user = { 
            name, 
            avatar: avatar || CONFIG.DEFAULT_AVATAR, 
            bio: bio || '写下你的诗意故事'
        };
        
        DataManager.saveAll();
        DataManager.updateLoginUI();
        PageManager.renderMySpace();
        Utils.showNotification(`欢迎回来，${name}！`, 'success');
    },
    
    // 登出
    logout() {
        if (confirm('确定要退出登录吗？')) {
            AppState.user = null;
            DataManager.saveAll();
            DataManager.updateLoginUI();
            PageManager.renderMySpace();
            Utils.showNotification('已退出登录', 'info');
        }
    },
    
    // 点赞诗
    likePoem(poemId, buttonElement = null) {
        const liked = LikeManager.likePoem(poemId);
        
        if (liked !== false) {
            // 更新按钮状态
            if (buttonElement) {
                const likeCount = buttonElement.previousElementSibling;
                if (likeCount && likeCount.classList.contains('like-count')) {
                    const currentLikes = parseInt(likeCount.textContent);
                    likeCount.textContent = liked ? currentLikes + 1 : currentLikes - 1;
                }
                buttonElement.classList.toggle('liked', liked);
                buttonElement.innerHTML = liked ? '❤' : '🤍';
            }
            
            // 更新所有页面显示
            PageManager.renderSelectedPoemsGrid();
            PageManager.renderStoryPoem();
            PageManager.renderMySpace();
            
            // 重新初始化轮播以更新点赞状态
            if (AppState.currentPage === 'home') {
                const track = document.getElementById('poem-track');
                if (track) {
                    track.innerHTML = '';
                    PoemCarousel.init();
                }
            }
            
            Utils.showNotification(liked ? '点赞成功！' : '已取消点赞', 'success');
        }
    },
    
    // 打开故事详情
    openStoryDetail(storyId) {
        const story = AppState.stories.find(s => s.id === storyId);
        if (!story) {
            Utils.showNotification('故事不存在', 'error');
            return;
        }
        
        // 增加阅读数
        story.reads = (story.reads || 0) + 1;
        DataManager.saveAll();
        
        const modal = Modal.show(`
            <div style="max-width:800px;">
                <h2 style="margin-bottom:8px;">${Utils.escapeHTML(story.title)}</h2>
                <div class="muted" style="margin-bottom:20px;">
                    by ${Utils.escapeHTML(story.author)} · ${Utils.timeAgo(story.time)}
                    <span class="tag" style="margin-left:12px;">${Utils.escapeHTML(story.tag)}</span>
                </div>
                
                ${story.image ? `
                    <div style="margin:20px 0;">
                        <img src="${story.image}" alt="${Utils.escapeHTML(story.title)}" 
                             style="width:100%;border-radius:16px;box-shadow:0 10px 30px rgba(0,0,0,0.3);">
                    </div>
                ` : ''}
                
                <div style="white-space:pre-wrap;line-height:1.8;font-size:16px;padding:20px 0;">
                    ${Utils.escapeHTML(story.content)}
                </div>
                
                <div style="margin-top:30px;padding-top:20px;border-top:1px solid rgba(255,255,255,0.1);display:flex;justify-content:space-between;align-items:center;">
                    <div class="muted">
                        👁 ${story.reads || 0} 次阅读 · ❤ ${story.likes || 0} 个喜欢
                    </div>
                    <div>
                        <button class="btn gradient-btn" onclick="App.likeStory(${story.id})" style="margin-right:8px;">
                            ❤ 喜欢
                        </button>
                        <button class="btn secondary" onclick="Modal.close()">关闭</button>
                    </div>
                </div>
            </div>
        `);
        
        // 更新列表
        PageManager.renderStory();
        PageManager.renderHome();
        PageManager.renderMySpace();
    },
    
    // 喜欢故事
    likeStory(storyId) {
        const liked = LikeManager.likeStory(storyId);
        
        if (liked !== false) {
            Modal.close();
            Utils.showNotification(liked ? '点赞成功！' : '已取消点赞', 'success');
            
            // 更新相关页面
            PageManager.renderStory();
            PageManager.renderHome();
            PageManager.renderMySpace();
            PageManager.renderStoryPoem();
        }
    },
    
    // 打开故事模态框
    openStoryModal() {
        const modal = Modal.show(`
            <div>
                <h2 style="margin-bottom:16px;">📖 分享你的故事</h2>
                
                <div style="margin-bottom:16px;">
                    <label style="display:block;margin-bottom:8px;font-weight:600;">标题</label>
                    <input id="modal-story-title" type="text" placeholder="给你的故事起个名字..." 
                           style="width:100%;padding:12px;border-radius:12px;border:1px solid rgba(100,80,255,0.3);background:rgba(20,20,50,0.5);color:white;font-size:16px;">
                </div>
                
                <div style="margin-bottom:16px;">
                    <label style="display:block;margin-bottom:8px;font-weight:600;">标签</label>
                    <input id="modal-story-tag" type="text" placeholder="如：初遇、暗恋、热恋..." 
                           style="width:100%;padding:12px;border-radius:12px;border:1px solid rgba(100,80,255,0.3);background:rgba(20,20,50,0.5);color:white;font-size:16px;">
                </div>
                
                <div style="margin-bottom:16px;">
                    <label style="display:block;margin-bottom:8px;font-weight:600;">图片 URL（可选）</label>
                    <input id="modal-story-image" type="text" placeholder="https://example.com/image.jpg" 
                           style="width:100%;padding:12px;border-radius:12px;border:1px solid rgba(100,80,255,0.3);background:rgba(20,20,50,0.5);color:white;font-size:16px;">
                </div>
                
                <div style="margin-bottom:20px;">
                    <label style="display:block;margin-bottom:8px;font-weight:600;">正文</label>
                    <textarea id="modal-story-content" rows="8" placeholder="写下你的故事..." 
                              style="width:100%;padding:12px;border-radius:12px;border:1px solid rgba(100,80,255,0.3);background:rgba(20,20,50,0.5);color:white;font-size:16px;resize:vertical;"></textarea>
                </div>
                
                <div style="display:flex;justify-content:flex-end;gap:12px;">
                    <button class="btn secondary" onclick="Modal.close()">取消</button>
                    <button class="btn gradient-btn" onclick="App.submitStory()">发布故事</button>
                </div>
            </div>
        `);
    },
    
    // 提交故事
    submitStory() {
        const title = DOM.get('#modal-story-title')?.value.trim();
        const tag = DOM.get('#modal-story-tag')?.value.trim() || '未分类';
        const image = DOM.get('#modal-story-image')?.value.trim() || '';
        const content = DOM.get('#modal-story-content')?.value.trim();
        
        if (!title || !content) {
            Utils.showNotification('请填写标题和正文', 'warning');
            return;
        }
        
        const newStory = {
            id: Date.now(),
            title,
            author: AppState.user ? AppState.user.name : '匿名',
            authorId: AppState.user ? AppState.user.name : 'anonymous',
            content,
            tag,
            image: image || null,
            reads: 0,
            likes: 0,
            time: Date.now(),
            publishTime: Date.now()
        };
        
        AppState.stories.unshift(newStory);
        DataManager.saveAll();
        
        Modal.close();
        Utils.showNotification('故事发布成功！', 'success');
        
        // 更新所有相关页面
        PageManager.renderStory();
        PageManager.renderHome();
        PageManager.renderMySpace();
        PageManager.renderStoryPoem();
    },
    
    // 打开诗作模态框
    openPoemModal() {
        const modal = Modal.show(`
            <div>
                <h2 style="margin-bottom:16px;">✍️ 投稿三行情诗</h2>
                <p class="muted" style="margin-bottom:20px;">三行短诗，温柔或震撼</p>
                
                <textarea id="modal-poem-content" rows="6" placeholder="每行一句，最多三行
示例：
我爱你
剩下两行
全是废话" 
                          style="width:100%;padding:16px;border-radius:12px;border:1px solid rgba(100,80,255,0.3);background:rgba(20,20,50,0.5);color:white;font-size:16px;resize:vertical;"></textarea>
                
                <div style="display:flex;justify-content:flex-end;gap:12px;margin-top:20px;">
                    <button class="btn secondary" onclick="Modal.close()">取消</button>
                    <button class="btn gradient-btn" onclick="App.submitPoem()">发布诗作</button>
                </div>
            </div>
        `);
    },
    
    // 提交诗作
    submitPoem() {
        const content = DOM.get('#modal-poem-content')?.value.trim();
        if (!content) {
            Utils.showNotification('请输入诗句', 'warning');
            return;
        }
        
        const lines = content.split('\n')
            .map(line => line.trim())
            .filter(line => line)
            .slice(0, 3);
        
        if (lines.length === 0) {
            Utils.showNotification('请输入有效的诗句', 'warning');
            return;
        }
        
        const newPoem = {
            id: Date.now(),
            lines,
            title: '《无题》',
            author: AppState.user ? AppState.user.name : '匿名',
            authorId: AppState.user ? AppState.user.name : 'anonymous',
            emoji: '📝',
            likes: 0,
            time: Date.now(),
            publishTime: Date.now()
        };
        
        // 添加到精选诗
        SELECTED_POEMS.unshift(newPoem);
        DataManager.saveAll();
        
        Modal.close();
        Utils.showNotification('诗作发布成功！', 'success');
        
        // 更新所有相关页面
        PageManager.renderSelectedPoemsGrid();
        PageManager.renderMySpace();
        PageManager.renderStoryPoem();
        
        // 重新初始化轮播
        if (AppState.currentPage === 'home') {
            const track = document.getElementById('poem-track');
            if (track) {
                track.innerHTML = '';
                PoemCarousel.init();
            }
        }
    },
    
    // 发布到树洞
    postToTree() {
        const input = DOM.get('#tree-input');
        if (!input) return;
        
        const text = input.value.trim();
        if (!text) {
            Utils.showNotification('请输入内容', 'warning');
            return;
        }
        
        if (text.length > 500) {
            Utils.showNotification('内容不能超过500字', 'warning');
            return;
        }
        
        const newPost = {
            id: Date.now(),
            text,
            time: Date.now()
        };
        
        AppState.tree.unshift(newPost);
        DataManager.saveAll();
        input.value = '';
        
        PageManager.renderHealing();
        Utils.showNotification('已发布到树洞', 'success');
    },
    
    // 显示诗词详情
    showPoemDetail(poem) {
        const modal = Modal.show(`
            <div>
                <h2 style="margin-bottom:8px;">${Utils.escapeHTML(poem.title)}</h2>
                <div class="muted" style="margin-bottom:20px;">
                    ${Utils.escapeHTML(poem.author)}《${Utils.escapeHTML(poem.work)}》
                </div>
                
                <pre style="font-family:'Ma Shan Zheng', cursive;font-size:18px;line-height:2;white-space:pre-wrap;margin:20px 0;padding:20px;background:rgba(255,255,255,0.05);border-radius:12px;">
${Utils.escapeHTML(poem.lines.join('\n'))}
                </pre>
                
                <div style="margin-top:20px;">
                    ${poem.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                
                <div style="text-align:right;margin-top:30px;">
                    <button class="btn gradient-btn" onclick="Modal.close()">关闭</button>
                </div>
            </div>
        `);
    },
    
    // 刷新在线诗词
    refreshOnlinePoems() {
        const onlinePoems = DOM.get('#online-poems');
        if (!onlinePoems) return;
        
        const btn = DOM.get('#refresh-online');
        if (btn) {
            btn.innerHTML = '加载中...';
            btn.disabled = true;
        }
        
        // 模拟网络请求
        setTimeout(() => {
            const mockPoems = [
                {
                    title: "相思",
                    author: "王维",
                    lines: ["红豆生南国，", "春来发几枝。", "愿君多采撷，此物最相思。"]
                },
                {
                    title: "锦瑟",
                    author: "李商隐",
                    lines: ["锦瑟无端五十弦，", "一弦一柱思华年。", "庄生晓梦迷蝴蝶，望帝春心托杜鹃。"]
                },
                {
                    title: "静夜思",
                    author: "李白",
                    lines: ["床前明月光，", "疑是地上霜。", "举头望明月，低头思故乡。"]
                }
            ];
            
            onlinePoems.innerHTML = '';
            mockPoems.forEach(poem => {
                const item = DOM.create('div', 'poem-item');
                item.innerHTML = `
                    <div style="font-weight:600;margin-bottom:4px;">${Utils.escapeHTML(poem.title)}</div>
                    <div class="muted" style="font-size:12px;margin-bottom:8px;">${Utils.escapeHTML(poem.author)}</div>
                    <pre style="margin:0;font-size:13px;white-space:pre-wrap;">${Utils.escapeHTML(poem.lines.join('\n'))}</pre>
                `;
                onlinePoems.appendChild(item);
            });
            
            if (btn) {
                btn.innerHTML = '刷新诗词';
                btn.disabled = false;
            }
            
            Utils.showNotification('已更新在线诗词', 'success');
        }, 1500);
    },
    
    // 搜索功能
    performSearch(query) {
        if (!query) {
            Utils.showNotification('请输入搜索关键词', 'info');
            return;
        }
        
        if (!AppState.searchEngine) {
            Utils.showNotification('搜索功能未就绪', 'warning');
            return;
        }
        
        const results = AppState.searchEngine.search(query);
        
        if (results.length === 0) {
            Modal.show(`
                <div>
                    <h2 style="margin-bottom:16px;">搜索：${Utils.escapeHTML(query)}</h2>
                    <div class="card text-center">
                        <h3>🔍 未找到结果</h3>
                        <p class="muted mt-10">换个关键词试试？</p>
                    </div>
                    <div style="text-align:right;margin-top:20px;">
                        <button class="btn gradient-btn" onclick="Modal.close()">关闭</button>
                    </div>
                </div>
            `);
            return;
        }
        
        let html = `
            <div>
                <h2 style="margin-bottom:16px;">搜索：${Utils.escapeHTML(query)}</h2>
                <div style="margin-bottom:20px;">
                    <span class="tag">找到 ${results.length} 个结果</span>
                </div>
        `;
        
        results.forEach(result => {
            const item = result.item;
            
            if (item.type === 'story') {
                html += `
                    <div class="card" style="margin-bottom:16px;">
                        <h4 style="margin-bottom:8px;">${Utils.escapeHTML(item.title)}</h4>
                        <p class="muted" style="margin-bottom:12px;font-size:14px;">
                            ${Utils.escapeHTML(item.content.substring(0, 120))}...
                        </p>
                        <div style="display:flex;justify-content:space-between;align-items:center;">
                            <div class="muted" style="font-size:12px;">
                                by ${Utils.escapeHTML(item.author)} · ${Utils.timeAgo(item.time)}
                            </div>
                            <button class="btn gradient-btn small" onclick="location.href='初遇.html'; Modal.close();">
                                阅读
                            </button>
                        </div>
                    </div>
                `;
            } else if (item.type === 'selected_poem') {
                const likes = LikeManager.getLikes(item.id);
                const liked = LikeManager.isLiked(item.id);
                html += `
                    <div class="card" style="margin-bottom:16px;">
                        <pre style="font-family:'Ma Shan Zheng', cursive;font-size:16px;line-height:1.6;margin:0 0 12px 0;white-space:pre-wrap;">
${Utils.escapeHTML(item.lines.join('\n'))}
                        </pre>
                        <div style="display:flex;justify-content:space-between;align-items:center;">
                            <div class="muted" style="font-size:12px;">
                                ${Utils.escapeHTML(item.title)} · by ${Utils.escapeHTML(item.author)}
                            </div>
                            <div style="display:flex;align-items:center;gap:8px;">
                                <span>${likes}</span>
                                <button class="like-btn ${liked ? 'liked' : ''}" data-id="${item.id}" style="background:none; border:none; cursor:pointer; font-size:18px; color:#fff;">
                                    ${liked ? '❤' : '🤍'}
                                </button>
                            </div>
                        </div>
                    </div>
                `;
            } else {
                html += `
                    <div class="card" style="margin-bottom:16px;">
                        <pre style="font-family:'Ma Shan Zheng', cursive;font-size:16px;line-height:1.6;margin:0 0 12px 0;white-space:pre-wrap;">
${Utils.escapeHTML(item.lines.join('\n'))}
                        </pre>
                        <div style="display:flex;justify-content:space-between;align-items:center;">
                            <div class="muted" style="font-size:12px;">
                                by ${Utils.escapeHTML(item.author || '匿名')}
                            </div>
                            <button class="btn gradient-btn small" onclick="App.votePoem(${item.id}); Modal.close();">
                                投票 (${item.likes || 0})
                            </button>
                        </div>
                    </div>
                `;
            }
        });
        
        html += `
                <div style="text-align:right;margin-top:20px;">
                    <button class="btn gradient-btn" onclick="Modal.close()">关闭</button>
                </div>
            </div>
        `;
        
        Modal.show(html);
        
        // 绑定点赞事件
        setTimeout(() => {
            const likeBtns = document.querySelectorAll('.modal-content .like-btn');
            likeBtns.forEach(btn => {
                btn.addEventListener('click', function(e) {
                    e.stopPropagation();
                    const poemId = parseInt(this.dataset.id);
                    App.likePoem(poemId, this);
                });
            });
        }, 100);
    },
    
    // 显示简单搜索建议
    showSimpleSearchResults(query) {
        if (!AppState.searchEngine) return;
        
        const searchResults = document.getElementById('search-results');
        if (!searchResults) return;
        
        const results = AppState.searchEngine.search(query).slice(0, 5);
        
        if (results.length === 0) {
            searchResults.innerHTML = '<div class="search-no-results">未找到相关结果</div>';
        } else {
            let html = '';
            results.forEach(result => {
                const item = result.item;
                
                if (item.type === 'story') {
                    const preview = item.content.substring(0, 60) + '...';
                    html += `
                        <div class="search-result-item" onclick="location.href='初遇.html'">
                            <div style="font-weight:600;margin-bottom:4px;">📖 ${Utils.escapeHTML(item.title)}</div>
                            <div style="font-size:13px;color:var(--text-muted);">${Utils.escapeHTML(preview)}</div>
                        </div>
                    `;
                } else {
                    const poemText = item.lines.join(' ');
                    const preview = poemText.length > 60 ? poemText.substring(0, 60) + '...' : poemText;
                    
                    html += `
                        <div class="search-result-item" onclick="PageManager.showPage('arena')">
                            <div style="font-weight:600;margin-bottom:4px;">✍️ ${item.title || '三行情诗'}</div>
                            <div style="font-size:13px;color:var(--text-muted);">${Utils.escapeHTML(preview)}</div>
                        </div>
                    `;
                }
            });
            searchResults.innerHTML = html;
        }
        
        searchResults.classList.add('active');
    },
    
    // 诗名为爱页面投稿弹窗
    openStoryPoemModal() {
        document.getElementById('storypoem-modal').style.display = 'block';
    },
    
    // 提交诗名为爱页面投稿
submitStoryPoemPost() {
    // 🔥【关键修复】添加登录检查 - 未登录时弹出提示
    if (!AppState.user) {
        Utils.showNotification('请先登录才能发布内容', 'warning');
        return;
    }
    
    const modal = document.getElementById('storypoem-modal');
    const activeType = modal.querySelector('.post-type-btn.active').dataset.type;
    const title = document.getElementById('storypoem-title')?.value.trim();
    const image = document.getElementById('storypoem-image')?.value.trim() || '';
    const content = document.getElementById('storypoem-content')?.value.trim();
    
    if (!content) {
        Utils.showNotification('请输入内容', 'warning');
        return;
    }
    
    if (activeType === 'poem') {
        // 投稿三行情诗
        const lines = content.split('\n')
            .map(line => line.trim())
            .filter(line => line)
            .slice(0, 3);
        
        if (lines.length === 0) {
            Utils.showNotification('请输入有效的诗句', 'warning');
            return;
        }
        
        const newPoem = {
            id: Date.now(),
            lines,
            title: title || '《无题》',
            author: AppState.user ? AppState.user.name : '匿名',
            authorId: AppState.user ? AppState.user.name : 'anonymous',
            emoji: '📝',
            likes: 0,
            time: Date.now(),
            publishTime: Date.now()
        };
        
        AppState.poems.unshift(newPoem);
        /* ===== 同步到精选诗，让首页轮播 & 我的空间可见 ===== */
SELECTED_POEMS.unshift(newPoem);               // ① 加入轮播/我的空间数据源
Utils.storage.set(STORAGE_KEYS.SELECTED_POEMS, SELECTED_POEMS); // ② 立即落盘

        DataManager.saveAll();
        
        Utils.showNotification('诗作投稿成功！', 'success');
    } 
    else if (activeType === 'story') {
        if (!title) {
            Utils.showNotification('请填写故事标题', 'warning');
            return;
        }
        
        const newStory = {
            id: Date.now(),
            title,
            author: AppState.user ? AppState.user.name : '匿名',
            authorId: AppState.user ? AppState.user.name : 'anonymous',
            content,
            tag: '投稿',
            image: image || null,
            reads: 0,
            likes: 0,
            time: Date.now(),
            publishTime: Date.now()
        };
        
        AppState.stories.unshift(newStory);
        DataManager.saveAll();
        
        Utils.showNotification('故事投稿成功！已生成专属链接', 'success');
    }
    
    // ✅ 将清理代码移入函数末尾（统一处理）
    // 关闭弹窗
    document.getElementById('storypoem-modal').style.display = 'none';
    document.getElementById('storypoem-title').value = '';
    document.getElementById('storypoem-image').value = '';
    document.getElementById('storypoem-content').value = '';
    
    // 更新所有相关页面
    PageManager.renderHome();
    PageManager.renderStory();
    PageManager.renderMySpace();
    PageManager.renderStoryPoem();
    PageManager.renderSelectedPoemsGrid();
    
    // 重新初始化轮播
    if (AppState.currentPage === 'home') {
        const track = document.getElementById('poem-track');
        if (track) {
            track.innerHTML = '';
            PoemCarousel.init();
        }
    }
},
    
    // 导出数据
    exportData() {
        DataManager.exportData();
    }
};

// ========== 启动应用 ==========
// 等待DOM加载完成
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => App.init());
} else {
    App.init();
}

// 暴露全局对象
window.PoetryIsle = App;
// === 新增：故事详情加载逻辑 ===
document.addEventListener('DOMContentLoaded', function() {
  if (window.location.pathname.endsWith('story.html')) {
    loadStoryDetail();
  }
});

function loadStoryDetail() {
  const urlParams = new URLSearchParams(window.location.search);
  const storyId = urlParams.get('id');
  
  if (!storyId) {
    document.getElementById('story-content').innerText = '错误：未提供故事ID';
    return;
  }
  
  const story = AppState.stories.find(s => s.id === parseInt(storyId));
  
  if (!story) {
    document.getElementById('story-content').innerText = '错误：故事未找到';
    return;
  }
  
  document.getElementById('story-title').innerText = story.title;
  document.getElementById('story-meta').innerText = `${story.author} · ${Utils.timeAgo(story.publishTime)}`;
  document.getElementById('story-content').innerHTML = story.content;
  
  if (story.image) {
    const img = document.createElement('img');
    img.src = story.image;
    img.alt = story.title;
    img.style.width = '100%';
    img.style.borderRadius = '16px';
    img.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
    img.style.marginBottom = '20px';
    document.getElementById('story-content').insertBefore(img, document.getElementById('story-content').firstChild);
  }
}
