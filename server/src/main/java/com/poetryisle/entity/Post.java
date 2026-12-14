package com.poetryisle.entity;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class Post {

    private Long id;
    private Long userId;
    /** poem = 三行情诗，story = 短篇故事 */
    private String type;
    private String title;
    private String content;
    private String imageUrl;
    private String tag;
    /** 1 公开，0 仅自己可见 */
    private Integer isPublic;
    private Integer likeCount;
    private Integer commentCount;
    private Integer viewCount;

    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime createdAt;

    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime updatedAt;
}
