package com.poetryisle.vo;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.Data;

import java.time.LocalDateTime;

/**
 * 作品展示对象：在 Post 基础上补充作者信息与"我是否点过赞"
 */
@Data
public class PostVO {

    private Long id;
    private Long userId;
    private String type;
    private String title;
    private String content;
    private String imageUrl;
    private String tag;
    private Integer isPublic;
    private Integer likeCount;
    private Integer commentCount;
    private Integer viewCount;

    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime createdAt;

    private String authorNickname;
    private String authorAvatar;
    private Boolean liked;
}
