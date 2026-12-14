-- ============================================================
--  ∞ + 诗行 · Poetry Isle   H2 演示库结构（h2 profile 专用）
--  与 server/sql/schema.sql（MySQL 8 版）表结构一致，
--  仅为 H2 语法做了最小调整：去掉 ENGINE / CHARSET / 列注释 /
--  ON UPDATE CURRENT_TIMESTAMP（更新时间由业务代码写入）。
--  每次启动由 spring.sql.init 执行，DROP + CREATE 保证可重复运行。
-- ============================================================

DROP TABLE IF EXISTS users;
CREATE TABLE users (
    id            BIGINT       NOT NULL AUTO_INCREMENT,
    username      VARCHAR(40)  NOT NULL,
    password      VARCHAR(120) NOT NULL,
    nickname      VARCHAR(40)  NOT NULL,
    avatar        VARCHAR(300) DEFAULT NULL,
    bio           VARCHAR(200) DEFAULT NULL,
    role          VARCHAR(20)  NOT NULL DEFAULT 'USER',
    created_at    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    last_login_at DATETIME     DEFAULT NULL,
    PRIMARY KEY (id),
    CONSTRAINT uk_username UNIQUE (username)
);

DROP TABLE IF EXISTS posts;
CREATE TABLE posts (
    id            BIGINT       NOT NULL AUTO_INCREMENT,
    user_id       BIGINT       NOT NULL,
    type          VARCHAR(10)  NOT NULL DEFAULT 'poem',
    title         VARCHAR(120) DEFAULT NULL,
    content       TEXT         NOT NULL,
    image_url     VARCHAR(300) DEFAULT NULL,
    tag           VARCHAR(100) DEFAULT NULL,
    is_public     TINYINT      NOT NULL DEFAULT 1,
    like_count    INT          NOT NULL DEFAULT 0,
    comment_count INT          NOT NULL DEFAULT 0,
    view_count    INT          NOT NULL DEFAULT 0,
    created_at    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
);
CREATE INDEX idx_posts_user ON posts (user_id);
CREATE INDEX idx_posts_type_created ON posts (type, created_at);
CREATE INDEX idx_posts_created ON posts (created_at);

DROP TABLE IF EXISTS post_likes;
CREATE TABLE post_likes (
    id         BIGINT   NOT NULL AUTO_INCREMENT,
    user_id    BIGINT   NOT NULL,
    post_id    BIGINT   NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    CONSTRAINT uk_user_post UNIQUE (user_id, post_id)
);
CREATE INDEX idx_likes_post ON post_likes (post_id);

DROP TABLE IF EXISTS comments;
CREATE TABLE comments (
    id         BIGINT        NOT NULL AUTO_INCREMENT,
    post_id    BIGINT        NOT NULL,
    user_id    BIGINT        DEFAULT NULL,
    is_agent   TINYINT       NOT NULL DEFAULT 0,
    content    VARCHAR(1000) NOT NULL,
    created_at DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
);
CREATE INDEX idx_comments_post_created ON comments (post_id, created_at);

DROP TABLE IF EXISTS tree_holes;
CREATE TABLE tree_holes (
    id         BIGINT       NOT NULL AUTO_INCREMENT,
    user_id    BIGINT       DEFAULT NULL,
    content    VARCHAR(500) NOT NULL,
    created_at DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
);
CREATE INDEX idx_tree_created ON tree_holes (created_at);

DROP TABLE IF EXISTS handbook_notes;
CREATE TABLE handbook_notes (
    id         BIGINT      NOT NULL AUTO_INCREMENT,
    user_id    BIGINT      NOT NULL,
    note_date  DATE        NOT NULL,
    content    TEXT        DEFAULT NULL,
    color      VARCHAR(60) DEFAULT NULL,
    updated_at DATETIME    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    CONSTRAINT uk_user_date UNIQUE (user_id, note_date)
);

DROP TABLE IF EXISTS agent_states;
CREATE TABLE agent_states (
    id             BIGINT      NOT NULL AUTO_INCREMENT,
    user_id        BIGINT      NOT NULL,
    outfit         VARCHAR(30) NOT NULL DEFAULT 'default',
    today_seconds  INT         NOT NULL DEFAULT 0,
    stat_day       DATE        DEFAULT NULL,
    total_seconds  BIGINT      NOT NULL DEFAULT 0,
    last_heartbeat DATETIME    DEFAULT NULL,
    PRIMARY KEY (id),
    CONSTRAINT uk_agent_user UNIQUE (user_id)
);

DROP TABLE IF EXISTS chat_logs;
CREATE TABLE chat_logs (
    id         BIGINT      NOT NULL AUTO_INCREMENT,
    user_id    BIGINT      NOT NULL,
    role       VARCHAR(10) NOT NULL,
    content    TEXT        NOT NULL,
    created_at DATETIME    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
);
CREATE INDEX idx_chat_user_created ON chat_logs (user_id, created_at);
