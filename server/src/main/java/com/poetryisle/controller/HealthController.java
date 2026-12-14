package com.poetryisle.controller;

import com.poetryisle.ai.LlmClient;
import com.poetryisle.common.Result;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.LinkedHashMap;
import java.util.Map;

/**
 * 连通性自检接口：浏览器/手机直接访问 /api/health 即可确认后端可达、大模型是否启用。
 * 手机端调试时非常有用：能打开这个地址，说明局域网和端口都没问题。
 */
@RestController
@RequestMapping("/api")
public class HealthController {

    private final LlmClient llmClient;

    public HealthController(LlmClient llmClient) {
        this.llmClient = llmClient;
    }

    @GetMapping("/health")
    public Result<Map<String, Object>> health() {
        Map<String, Object> data = new LinkedHashMap<>();
        data.put("status", "ok");
        data.put("service", "poetry-isle-server");
        data.put("time", LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss")));
        data.put("aiEnabled", llmClient.isEnabled());
        return Result.ok(data);
    }
}
