package com.poetryisle.vo;

import lombok.Data;

import java.util.List;

/**
 * 诗诗的当前状态：心情由当日在线时长决定
 */
@Data
public class AgentStateVO {

    private String nickname;
    private String outfit;
    /** quiet / calm / happy / excited */
    private String mood;
    private String moodLabel;
    private String moodText;
    private Integer todaySeconds;
    private Long totalSeconds;
    /** "陪你 2 小时 15 分钟" 这类可直接展示的文案 */
    private String todayText;
    /** 是否已接入大模型（前端可据此提示"当前为离线模式"） */
    private boolean aiEnabled;
    private List<OutfitOption> outfits;

    @Data
    public static class OutfitOption {
        private String code;
        private String name;

        public OutfitOption(String code, String name) {
            this.code = code;
            this.name = name;
        }
    }
}
