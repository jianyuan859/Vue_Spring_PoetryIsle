# ∞ + 诗行 · Poetry Isle

> 情感诗歌叙事社区 —— 把没能说出口的话，写成诗、装订成册，再交给一个会记得你的小人。

**Vue 3 + Spring Boot 3 + MySQL 8 前后端分离实现**｜仓库名 `Vue_Spring_PoetryIsle`（技术栈 + 项目名）

在线演示：**https://poetry-isle-364705-8-1559218405.sh.run.tcloudbase.com**
（CloudBase 云托管，Docker 单容器 + 内置 H2 演示库，直接打开就能用，账号见下；默认域名有访问频率限制，正式使用请按第十一节接 MySQL 与自定义域名）

<img src="docs/assets/05-online.png" width="300" alt="线上首页实况" />
安卓安装包：**[Releases · app-debug.apk](https://github.com/jianyuan859/Vue_Spring_PoetryIsle/releases)**

<p align="center">
  <img src="docs/assets/01-home.png" width="250" alt="首页星空">
  <img src="docs/assets/02-poem-3d.png" width="250" alt="3D 三行情诗长廊">
  <img src="docs/assets/03-outfit.png" width="250" alt="诗诗换装">
</p>
<p align="center">
  <img src="docs/assets/04-agent-comment.png" width="250" alt="评论区 @诗诗">
  <img src="docs/assets/demo.gif" width="250" alt="30 秒漫游">
</p>

> 演示账号（在线版与本地版一致）：`hualluo` / `paoli` / `he` / `aruan` / `wanxing`，密码统一 `123456`。

---

## 一、这是什么

一个「写诗 + 情绪叙事」的小社区。用户发三行情诗或情感故事，点赞、评论、投树洞，用日历式手账记下每天的心情；页面右下角常驻一个纯 CSS 绘制的 Q 版小人「诗诗」，她随你在线时长变心情、能换装，你在评论里 `@诗诗` 她会真的回你一句。

它经历了两段形态，仓库里都留着：

| 阶段 | 形态 | 位置 |
| --- | --- | --- |
| v1 | 纯前端三件套（`index.html` / `script.js` / `style.css` / `story.html`），数据存 LocalStorage | `v1_frontend/`（双击 `index.html` 可离线浏览） |
| v2 | 现在这套：Vue3 前端 + Spring Boot 后端 + MySQL 8 + JWT，数据全部落库，多用户互通 | `web/` + `server/` |

v1 与 v2 互不依赖，`v1_frontend/` 只作第一阶段留档。

---

## 二、三分钟跑起来

三种方式，按你手边有什么选一种即可。

### 方式 A：Docker 一键（最省事，不需要装 JDK / Node / MySQL）

```bash
docker build -t poetry-isle .
docker run -d -p 8080:8080 --name poetry-isle poetry-isle
# 浏览器打开 http://localhost:8080
```

镜像内是单端口整站：后端 jar 里塞了前端构建产物，数据库用内置 H2 内存库，每次启动自动建表并灌入 5 个演示账号 / 10 篇作品 / 3 条树洞。想接真实 MySQL，把 `SPRING_PROFILES_ACTIVE` 去掉 `h2` 并覆盖 `SPRING_DATASOURCE_*` 即可。

### 方式 B：Windows 一键脚本

```
start-dev.cmd     # 开发模式：自动拉起 MySQL(3307) → 后端(8080) → 前端(5173，带热更新)
build-all.cmd     # 打包模式：前端构建 → 拷进 jar 的 static → mvn package
```

`build-all.cmd` 产出 `server/target/poetry-isle-server.jar`，之后可以单端口独立运行：

```powershell
java -jar server\target\poetry-isle-server.jar --spring.profiles.active=h2
# 打开 http://localhost:8080
```

> 一键脚本做的事就是下面「方式 C」的三步，只是替你省掉手敲命令；部署到服务器时用方式 A 或 C 都一样。

### 方式 C：手动三步（想看每一步在干什么）

```powershell
# 1. 建库建表（MySQL 8，默认 3306，账号密码在 application.yml 里改）
mysql -uroot -e "source server/sql/schema.sql"

# 2. 后端
cd server && mvn -DskipTests package
java -jar target/poetry-isle-server.jar          # http://127.0.0.1:8080/api

# 3. 前端
cd ../web && npm install && npm run dev          # http://127.0.0.1:5173（/api 已代理到 8080）
```

三种方式启动后页面完全一样；区别只是开发模式有热更新、演示档重启会重置数据。

---

## 三、技术栈

| 层次 | 选型 |
| --- | --- |
| 后端 | Spring Boot 3.2.5、MyBatis 3.0.3、MySQL 8（演示档可切 H2）、JWT(jjwt 0.11.5)、BCrypt、Lombok |
| 前端 | Vue 3.4、Vite 5、Vue Router 4、Axios、CSS3（星空 / 3D 相册为纯 CSS 与 `requestAnimationFrame`） |
| 检索 | 后端内存倒排索引：中文双字切分 + 英文按空白，标题命中加权，60s TTL，发布/删除即时失效 |
| 智能体 | OpenAI 兼容协议（默认智谱 GLM-4-Flash），失败重试 3 次后降级为本地规则应答 |
| 跨端 | Capacitor 6（`web/android/`），同一套前端出安卓包 |
| 部署 | 单端口整站（前端产物进 jar 的 `static`）+ 多阶段 Dockerfile，可直接上云托管 |

---

## 四、目录结构

```
Vue_Spring_PoetryIsle/
├── v1_frontend/                 第一阶段留档：纯 HTML/CSS/JS（与新版无依赖）
├── server/                      Spring Boot 后端
│   ├── pom.xml
│   ├── sql/schema.sql           MySQL 8 建库建表脚本
│   ├── src/main/resources/
│   │   ├── application.yml      默认档：MySQL 8
│   │   ├── application-h2.yml   演示档：内置 H2，零外部依赖
│   │   ├── schema-h2.sql        H2 版建表脚本
│   │   └── mapper/*.xml         MyBatis SQL
│   └── src/main/java/com/poetryisle/
│       ├── common/              Result 统一响应、全局异常、CurrentUser
│       ├── config/              WebConfig（CORS / 拦截器 / SPA 回落）、JwtInterceptor
│       ├── controller/          Auth / Post / User / TreeHole / Note / Search / Agent
│       ├── service/             业务层
│       ├── mapper/              MyBatis 接口
│       ├── ai/LlmClient         OpenAI 兼容大模型客户端（可关闭）
│       └── seed/DataSeeder      演示数据（首次启动自动灌入）
├── web/                         Vue 3 前端
│   ├── src/{api,store,components,views,assets}
│   ├── .env.capacitor           打 App 时用的后端完整地址
│   ├── capacitor.config.json    Capacitor 配置（appId / appName / webDir）
│   └── android/                 Capacitor 生成的 Android 原生工程
├── docs/assets/                 README 用的截图与 GIF
├── Dockerfile                   多阶段构建：Node 打前端 → Maven 打后端 → JRE 运行
├── start-dev.cmd                一键启动开发环境
├── build-all.cmd                一键打包单端口整站 jar
└── README.md
```

---

## 五、功能对照（课题 6 条）

| 课题要求 | 实现情况 |
| --- | --- |
| ① 前后端数据交互，替换 LocalStorage，多用户互通 | ✅ 全部数据落 MySQL 8 张表；前端只留 token 与用户信息缓存，作品/点赞/评论/便签/树洞均走后端 |
| ② 注册、登录、个人中心、发布、浏览、点赞、评论 | ✅ 完整闭环：BCrypt + JWT(72h) + 拦截器写 CurrentUser；个人中心支持改昵称/签名、统计、删除作品 |
| ③ 固定形象智能体诗诗：Q 版形象、换装、心情随在线时长变化 | ✅ 纯 CSS 绘制（双丸子/刘海/高光眼/腮红/泡泡袖/裙摆/鞋），6 套换装，5 组动作，Canvas 星尘随心情变色，心跳驱动 4 档心情 |
| ④ @诗诗对话 + 双击悬浮形象唤起弹窗 + 站内检索 | ✅ 评论区 `@诗诗` 触发回复（可带检索）；双击小人打开对话弹窗；对话可检索站内公开诗文并回传命中卡片 |
| ⑤ 保留星空视觉、3D 诗文相册、作品墙 | ✅ 900 颗随机星、落日/云/月、∞ 装饰全部沿用；3D 相册与故事环复用原 CSS，数据改由后端驱动 |
| ⑥ 移动端适配 + Capacitor 打包 | ✅ 移动端响应式；Capacitor 6 工程已生成并同步，安卓包见 Releases |

---

## 六、接口清单（前缀 `/api`，统一返回 `{code, message, data}`）

`code`：0 成功 / 401 未登录 / 403 无权限 / 404 不存在 / 400 业务错误。

| 方法 | 路径 | 说明 | 登录 |
| --- | --- | --- | --- |
| POST | `/auth/register` | 注册 | 否 |
| POST | `/auth/login` | 登录，返回 token + user | 否 |
| GET | `/auth/me` | 当前用户 | 是 |
| PUT | `/auth/profile` | 改昵称/签名/头像 | 是 |
| GET | `/posts` | 列表，支持 `type/sort(hot\|latest)/authorId/keyword/page/size` | 否 |
| GET | `/posts/mine` | 我的作品（含非公开） | 是 |
| GET | `/posts/stats` | 我的作品数 / 获赞数 | 是 |
| GET | `/posts/{id}` | 详情 | 否 |
| POST | `/posts` | 发布 | 是 |
| PUT | `/posts/{id}` | 修改 | 是（作者） |
| DELETE | `/posts/{id}` | 删除 | 是（作者） |
| POST | `/posts/{id}/like` | 点赞/取消，返回 `liked` 与 `likeCount` | 是 |
| GET | `/posts/{id}/comments` | 评论列表 | 否 |
| POST | `/posts/{id}/comments` | 发评论；内容含 `@诗诗` 时诗诗自动回帖 | 是 |
| GET | `/users/{id}/posts` | 某用户公开作品 | 否 |
| GET | `/treehole` | 树洞列表 | 否 |
| POST | `/treehole` | 投递树洞（匿名展示） | 是 |
| GET | `/notes?year=&month=` | 某月便签 | 是 |
| PUT | `/notes/{date}` | 保存/更新某日便签 | 是 |
| GET | `/search?q=&limit=` | 站内检索公开作品 | 否 |
| GET | `/agent/state` | 诗诗状态（心情、今日在线时长、换装） | 否 |
| POST | `/agent/heartbeat` | 心跳上报在线时长（单次封顶 120s） | 是 |
| PUT | `/agent/outfit` | 换装 | 是 |
| POST | `/agent/chat` | 对话；带检索意图时返回 `hits` | 是 |

---

## 七、数据库（`poetry_isle`，8 张表）

| 表 | 用途 |
| --- | --- |
| `users` | 账号、昵称、签名、头像 |
| `posts` | 诗文作品：`type=poem\|story`、标题、正文、配图、标签、公开标记、点赞数 |
| `post_likes` | 点赞关系（用户 × 作品唯一） |
| `comments` | 评论，`is_agent=1` 表示诗诗的回复 |
| `tree_holes` | 树洞倾诉（匿名展示） |
| `handbook_notes` | 爱的编年史便签（用户 × 日期唯一，含便签颜色） |
| `agent_states` | 诗诗状态：累计在线秒数、心情、换装、最后心跳时间 |
| `chat_logs` | 诗诗对话历史（用于带上下文的多轮对话） |

> 两个方言版本：`server/sql/schema.sql`（MySQL 8）与 `server/src/main/resources/schema-h2.sql`（H2，演示档自动执行）。SQL 写法已统一到两边都能跑：`INSERT IGNORE`、`ON DUPLICATE KEY UPDATE`、`CASE WHEN` 均通过 H2 的 `MODE=MySQL` 兼容模式验证。

---

## 八、诗诗机制

**心情随当日在线时长变化**（阈值见 `application.yml` 的 `poetry.agent.*`）：

| 当日累计在线 | 心情 | 光晕 / 浮动节奏 |
| --- | --- | --- |
| < 600s | quiet 想你 | 慢、偏蓝 |
| < 3600s | calm 平静 | 中、偏紫 |
| < 10800s | happy 开心 | 快、粉 |
| ≥ 10800s | excited 雀跃 | 最快、金 |
| 未登录 | waiting 等待 | 慢、灰 |

前端每 60s 上报一次心跳（后端单次封顶 120s，防止伪造时长），状态变化即时反映在小人的光晕颜色与浮动速度上。

**换装**：`default` 星蓝裙 / `sakura` 樱色披风 / `moon` 月光礼裙 / `night` 夜行小斗篷 / `sunset` 晚霞纱裙 / `forest` 苔绿小袄，共 6 套。点小人右侧「衣」按钮打开衣柜，选中即时生效并写入 `agent_states.outfit` 持久化，换装时额外播一次转圈动作。颜色由 `agent.css` 的 `--dress-color` / `--dress-accent` 控制，换一套只换变量。

**动作**：`idle` 站立 / `wave` 挥手（点小人触发）/ `read` 低头读书 / `spin` 转圈（换装触发）/ `happy` 眯眼笑 / `sleep` 打盹（低心情更常出现）。空闲时每 9~18 秒随机播一个动作，持续约 3.2 秒，全部是 CSS keyframes，不加载额外图片。

**星尘**：小人脚下 Canvas 上 22 个粒子常驻飘浮，颜色与速度取自当前心情（`MOOD_TONE` 表）。

**检索**：句子里出现「搜/找/查/推荐/有没有/关于…」等意图词时，服务端先清洗检索词（剔除"帮我""一篇""诗"等虚词），再走站内倒排索引；命中结果既写进大模型提示词，也以 `hits` 返回前端做成可点击卡片。

---

## 九、接入大模型（OpenAI 兼容）

`application.yml` 里的 key 只读环境变量，**仓库中不含任何明文密钥**：

```yaml
poetry:
  ai:
    enabled: true
    base-url: https://open.bigmodel.cn/api/paas/v4
    api-key: ${POETRY_AI_API_KEY:}   # 由环境变量注入，不要写死
    model: glm-4-flash
```

```powershell
$env:POETRY_AI_API_KEY = "你的 key"
java -jar server\target\poetry-isle-server.jar
```

- `LlmClient` 走 `{base-url}/chat/completions`，智谱、DeepSeek、豆包方舟、通义都能接，只改 `base-url` / `model` 两行 + 换个 key。
- 选 `glm-4-flash` 是因为智谱免费模型里它最稳；同为免费的 `glm-4.7-flash` 高峰期常返回 `429 / code 1305`，实测不可用。
- 容错：失败自动重试 3 次（800ms / 1800ms 退避），仍失败则整条回复降级为本地规则应答，断网也能演示。
- 提示词做了幻觉约束：检索类回答只喂站内命中的标题、作者与正文片段，要求「引用诗句只能原样使用片段」，不允许自创诗句；检索问答不携带历史对话。
- 未配置 key 不报错：`LlmClient.isEnabled()` 返回 false，所有对话走本地规则应答（含检索播报、心情问答）。

---

## 十、打包安卓 App（Capacitor）

```powershell
cd web
npm run build:app     # 用 .env.capacitor 里的后端地址构建
npm run cap:sync      # build:app + npx cap sync android
npm run cap:open      # 用 Android Studio 打开工程
```

出调试包（本机 SDK 在 `D:\AndroidStudio\SDK`，`web/android/local.properties` 已指向它）：

```powershell
cd web\android
$env:JAVA_HOME="C:\Program Files\Java\jdk-17"
$env:ANDROID_HOME="D:\AndroidStudio\SDK"
.\gradlew.bat assembleDebug
# 产物：web\android\app\build\outputs\apk\debug\app-debug.apk
```

两个已踩过的坑，工程里都留了处理：

1. **Gradle 下载超时** — wrapper 已指向腾讯镜像 `https://mirrors.cloud.tencent.com/gradle/gradle-8.2.1-bin.zip`，`networkTimeout` 提到 60000。
2. **中文路径** — AGP 检测到项目路径含非 ASCII 会直接失败，`android/gradle.properties` 里 `android.overridePathCheck=true` 放行。

App 里没有 Vite 代理，请求必须指向完整地址：改 `web/.env.capacitor` 的 `VITE_API_BASE`（当前指向在线演示域名），再 `npm run cap:sync` 重新打包即可。

---

## 十一、部署说明

### 单端口整站（当前线上方式）

`build-all.cmd` / Dockerfile 都会把 `web/dist` 拷进 `server/src/main/resources/static/`，后端加了 SPA 回落（非 `/api` 的未知路径返回 `index.html`），所以：

- `http://host:8080/` → 前端首页
- `http://host:8080/story` → 直接刷新也不 404（Vue Router history 模式）
- `http://host:8080/api/**` → 后端接口

端口读 `PORT` 环境变量（默认 8080），云托管 / 容器注入即可，无需改配置。

线上这份部署在腾讯云 CloudBase 云托管（服务名 `poetry-isle`，环境 `vue-spring-speakmate-d9a35b5e685`）：

- 代码源：**公开 Git 仓库** → `jianyuan859/Vue_Spring_PoetryIsle` → `main` 分支
- 构建：仓库根目录 `Dockerfile`，三阶段（Node 打前端 → Maven 打后端 → JRE 运行）
- 端口映射：访问端口 80 → 服务端口 8080
- 配置：`SPRING_PROFILES_ACTIVE=h2`（已写进 Dockerfile 的 `ENV`），不需要挂数据库

想复刻这套部署：云托管 → 新建服务 → 使用公开 Git 仓库部署 → 填仓库地址、选 `main`、服务端口填 `8080`，其余保持默认即可。

### 在线演示用 H2，完整版用 MySQL

云端免费套餐给的是 PostgreSQL，没有 MySQL，所以演示档走 `--spring.profiles.active=h2`：内置内存库、启动自动建表灌数据、重启回到初始状态。**在线演示看到的内容是示例数据；完整版（`schema.sql` + MySQL 8）功能完全一致。**

---

## 十二、演进记录

| 阶段 | 内容 |
| --- | --- |
| 1 | 纯前端三件套：首页星空 / 3D 相册 / 作品墙，数据存 LocalStorage（归档于 `v1_frontend/`） |
| 2 | 拆前后端：Vue3 + Vite 重建视图，保留原 `id` 与样式，接口先 mock |
| 3 | Spring Boot 后端：8 张表、JWT 鉴权、发布/浏览/点赞/评论/便签/树洞全链路 |
| 4 | 诗诗：纯 CSS 形象 + 动作 + 换装 + 心跳心情 + `@诗诗` 评论回复 + 站内检索 |
| 5 | Capacitor 打包安卓：`web/android/` 工程、调试 APK |
| 6 | 工程化与上线：单端口整站、H2 演示档、Dockerfile、一键脚本、在线演示、文档 |

---

## 十三、已知边界

- 演示站是 H2 内存库，重启即重置；真实使用场景请按方式 C 接 MySQL 8。
- 大模型 key 需要自己配环境变量，未配置时诗诗走本地规则应答（功能不中断，但回复不带模型生成味）。
- 安卓包是 **debug 签名**，仅供体验；正式发布需自备 keystore 走 `assembleRelease`。
- v1 归档页里有若干外链图片，离线打开时部分图会缺，属预期（v1 只作留档，不再维护）。

---

<p align="center">愿诗意永存 ∞ 爱意不朽</p>
