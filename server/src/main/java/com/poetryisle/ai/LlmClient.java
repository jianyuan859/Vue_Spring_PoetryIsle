package com.poetryisle.ai;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.List;
import java.util.Map;

/**
 * OpenAI 兼容的大模型客户端（DeepSeek / 豆包方舟 / 通义 等均可直接用）。
 * 未配置 api-key 时 isEnabled() 为 false，上层会走本地规则应答，保证离线也能对话。
 */
@Component
public class LlmClient {

    private static final Logger log = LoggerFactory.getLogger(LlmClient.class);

    @Value("${poetry.ai.enabled:false}")
    private boolean enabled;

    @Value("${poetry.ai.base-url}")
    private String baseUrl;

    @Value("${poetry.ai.api-key:}")
    private String apiKey;

    @Value("${poetry.ai.model}")
    private String model;

    @Value("${poetry.ai.timeout-seconds:30}")
    private long timeoutSeconds;

    @Value("${poetry.ai.temperature:0.8}")
    private double temperature;

    private final ObjectMapper objectMapper = new ObjectMapper();

    public boolean isEnabled() {
        return enabled && apiKey != null && !apiKey.isBlank();
    }

    /**
     * @param messages 形如 [{role: system|user|assistant, content: "..."}]
     * @return 模型回复；任何异常都返回 null，由调用方降级
     */
    public String chat(List<Map<String, String>> messages) {
        if (!isEnabled()) {
            return null;
        }
        // 免费模型高峰期会返回 1305/429（访问量过大），重试两次再降级
        for (int attempt = 1; attempt <= 3; attempt++) {
            try {
                String body = objectMapper.writeValueAsString(Map.of(
                        "model", model,
                        "messages", messages,
                        "temperature", temperature,
                        "stream", false
                ));

                String endpoint = baseUrl.endsWith("/") ? baseUrl + "chat/completions" : baseUrl + "/chat/completions";

                HttpClient client = HttpClient.newBuilder()
                        .connectTimeout(Duration.ofSeconds(10))
                        .build();

                HttpRequest request = HttpRequest.newBuilder()
                        .uri(URI.create(endpoint))
                        .timeout(Duration.ofSeconds(timeoutSeconds))
                        .header("Content-Type", "application/json")
                        .header("Authorization", "Bearer " + apiKey)
                        .POST(HttpRequest.BodyPublishers.ofString(body, StandardCharsets.UTF_8))
                        .build();

                HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString(StandardCharsets.UTF_8));
                if (response.statusCode() >= 300) {
                    log.warn("大模型接口返回 {}（第 {} 次）：{}", response.statusCode(), attempt, response.body());
                    if (attempt < 3) {
                        Thread.sleep(attempt == 1 ? 800 : 1800);
                        continue;
                    }
                    return null;
                }

                JsonNode root = objectMapper.readTree(response.body());
                JsonNode content = root.path("choices").path(0).path("message").path("content");
                if (content.isMissingNode() || content.asText().isBlank()) {
                    log.warn("大模型返回结构异常：{}", response.body());
                    return null;
                }
                return content.asText().trim();
            } catch (Exception e) {
                log.warn("调用大模型失败（第 {} 次）：{}", attempt, e.getMessage());
                if (attempt < 3) {
                    try {
                        Thread.sleep(attempt == 1 ? 800 : 1800);
                    } catch (InterruptedException ignored) {
                        Thread.currentThread().interrupt();
                    }
                }
            }
        }
        return null;
    }
}
