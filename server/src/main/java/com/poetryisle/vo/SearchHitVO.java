package com.poetryisle.vo;

import lombok.Data;

/**
 * 站内检索命中项
 */
@Data
public class SearchHitVO {

    private Long id;
    private String type;
    private String title;
    private String snippet;
    private String authorNickname;
    private Integer likeCount;
    private int score;
}
