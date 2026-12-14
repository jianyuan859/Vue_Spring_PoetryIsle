package com.poetryisle.vo;

import lombok.Data;

import java.util.List;

/**
 * 一次对话的结果
 */
@Data
public class ChatReplyVO {

    private String reply;
    private String mood;
    private String moodLabel;
    /** 若本轮触发站内检索，返回命中的作品，前端可渲染成结果卡片 */
    private List<SearchHitVO> hits;
}
