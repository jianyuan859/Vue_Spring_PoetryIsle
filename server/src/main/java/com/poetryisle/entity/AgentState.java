package com.poetryisle.entity;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
public class AgentState {

    private Long id;
    private Long userId;
    /** 换装标识，前端按它渲染诗诗的衣服 */
    private String outfit;
    /** 当日累计在线秒数 */
    private Integer todaySeconds;
    private LocalDate statDay;
    private Long totalSeconds;

    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime lastHeartbeat;
}
