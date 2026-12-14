-- ============================================================
--  ∞ + 诗行 · Poetry Isle  数据库结构
--  MySQL 8.0 / utf8mb4
--  执行方式见 server/README 或在 Navicat 中直接运行本文件
-- ============================================================

CREATE DATABASE IF NOT EXISTS `poetry_isle`
    DEFAULT CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE `poetry_isle`;

-- ------------------------------------------------------------
-- 1. 用户表：多用户数据互通的基础
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
    `id`            BIGINT       NOT NULL AUTO_INCREMENT COMMENT '主键',
    `username`      VARCHAR(40)  NOT NULL COMMENT '登录名，唯一',
    `password`      VARCHAR(120) NOT NULL COMMENT 'BCrypt 加密后的密码',
    `nickname`      VARCHAR(40)  NOT NULL COMMENT '昵称',
    `avatar`        VARCHAR(300) DEFAULT NULL COMMENT '头像地址',
    `bio`           VARCHAR(200) DEFAULT NULL COMMENT '个性签名',
    `role`          VARCHAR(20)  NOT NULL DEFAULT 'USER' COMMENT 'USER / ADMIN',
    `created_at`    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `last_login_at` DATETIME     DEFAULT NULL,
    PRIMARY KEY (`id`),
    UNIQUE KEY `uk_username` (`username`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COMMENT '用户';

-- ------------------------------------------------------------
-- 2. 作品表：三行情诗 poem / 短篇故事 story
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `posts`;
CREATE TABLE `posts` (
    `id`            BIGINT       NOT NULL AUTO_INCREMENT,
    `user_id`       BIGINT       NOT NULL COMMENT '作者',
    `type`          VARCHAR(10)  NOT NULL DEFAULT 'poem' COMMENT 'poem / story',
    `title`         VARCHAR(120) DEFAULT NULL COMMENT '标题（诗可空）',
    `content`       TEXT         NOT NULL COMMENT '正文，换行即分行',
    `image_url`     VARCHAR(300) DEFAULT NULL COMMENT '配图地址',
    `tag`           VARCHAR(100) DEFAULT NULL COMMENT '标签，多个以逗号分隔',
    `is_public`     TINYINT      NOT NULL DEFAULT 1 COMMENT '1 公开全员可见 / 0 仅自己',
    `like_count`    INT          NOT NULL DEFAULT 0,
    `comment_count` INT          NOT NULL DEFAULT 0,
    `view_count`    INT          NOT NULL DEFAULT 0,
    `created_at`    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at`    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    KEY `idx_user` (`user_id`),
    KEY `idx_type_created` (`type`, `created_at`),
    KEY `idx_created` (`created_at`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COMMENT '诗文作品';

-- ------------------------------------------------------------
-- 3. 点赞表：用户与作品的多对多关系，唯一约束保证一人一赞
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `post_likes`;
CREATE TABLE `post_likes` (
    `id`         BIGINT   NOT NULL AUTO_INCREMENT,
    `user_id`    BIGINT   NOT NULL,
    `post_id`    BIGINT   NOT NULL,
    `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    UNIQUE KEY `uk_user_post` (`user_id`, `post_id`),
    KEY `idx_post` (`post_id`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COMMENT '点赞';

-- ------------------------------------------------------------
-- 4. 评论表：is_agent=1 表示诗诗代答
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `comments`;
CREATE TABLE `comments` (
    `id`         BIGINT   NOT NULL AUTO_INCREMENT,
    `post_id`    BIGINT   NOT NULL,
    `user_id`    BIGINT   DEFAULT NULL COMMENT '诗诗的评论为空',
    `is_agent`   TINYINT  NOT NULL DEFAULT 0,
    `content`    VARCHAR(1000) NOT NULL,
    `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    KEY `idx_post_created` (`post_id`, `created_at`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COMMENT '评论';

-- ------------------------------------------------------------
-- 5. 树洞表：匿名倾诉，记录 user_id 便于后续做"我的树洞"
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `tree_holes`;
CREATE TABLE `tree_holes` (
    `id`         BIGINT   NOT NULL AUTO_INCREMENT,
    `user_id`    BIGINT   DEFAULT NULL,
    `content`    VARCHAR(500) NOT NULL,
    `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    KEY `idx_created` (`created_at`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COMMENT '共鸣树洞';

-- ------------------------------------------------------------
-- 6. 手账便签：按日期一条
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `handbook_notes`;
CREATE TABLE `handbook_notes` (
    `id`         BIGINT      NOT NULL AUTO_INCREMENT,
    `user_id`    BIGINT      NOT NULL,
    `note_date`  DATE        NOT NULL,
    `content`    TEXT        DEFAULT NULL,
    `color`      VARCHAR(60) DEFAULT NULL COMMENT '便签底色',
    `updated_at` DATETIME    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    UNIQUE KEY `uk_user_date` (`user_id`, `note_date`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COMMENT '手账便签';

-- ------------------------------------------------------------
-- 7. 诗诗状态：心情、形象、当日在线时长
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `agent_states`;
CREATE TABLE `agent_states` (
    `id`              BIGINT   NOT NULL AUTO_INCREMENT,
    `user_id`         BIGINT   NOT NULL,
    `outfit`          VARCHAR(30) NOT NULL DEFAULT 'default' COMMENT '换装标识',
    `today_seconds`   INT      NOT NULL DEFAULT 0 COMMENT '当日累计在线秒数',
    `stat_day`        DATE     DEFAULT NULL COMMENT 'today_seconds 所属日期',
    `total_seconds`   BIGINT   NOT NULL DEFAULT 0 COMMENT '累计在线秒数',
    `last_heartbeat`  DATETIME DEFAULT NULL,
    PRIMARY KEY (`id`),
    UNIQUE KEY `uk_user` (`user_id`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COMMENT '诗诗状态';

-- ------------------------------------------------------------
-- 8. 对话记录：诗诗与用户的往来消息
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `chat_logs`;
CREATE TABLE `chat_logs` (
    `id`         BIGINT      NOT NULL AUTO_INCREMENT,
    `user_id`    BIGINT      NOT NULL,
    `role`       VARCHAR(10) NOT NULL COMMENT 'user / agent',
    `content`    TEXT        NOT NULL,
    `created_at` DATETIME    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`id`),
    KEY `idx_user_created` (`user_id`, `created_at`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COMMENT '对话记录';
