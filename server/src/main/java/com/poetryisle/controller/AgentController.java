package com.poetryisle.controller;

import com.poetryisle.common.CurrentUser;
import com.poetryisle.common.Result;
import com.poetryisle.dto.ChatReq;
import com.poetryisle.service.AgentService;
import com.poetryisle.vo.AgentStateVO;
import com.poetryisle.vo.ChatReplyVO;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/agent")
public class AgentController {

    private final AgentService agentService;

    public AgentController(AgentService agentService) {
        this.agentService = agentService;
    }

    @GetMapping("/state")
    public Result<AgentStateVO> state() {
        return Result.ok(agentService.state(CurrentUser.idOrNull()));
    }

    /** 前端每 60 秒上报一次在线时长 */
    @PostMapping("/heartbeat")
    public Result<AgentStateVO> heartbeat(@RequestBody Map<String, Integer> body) {
        int seconds = body.getOrDefault("seconds", 60);
        return Result.ok(agentService.heartbeat(CurrentUser.require(), seconds));
    }

    @PutMapping("/outfit")
    public Result<AgentStateVO> outfit(@RequestBody Map<String, String> body) {
        return Result.ok(agentService.setOutfit(CurrentUser.require(), body.getOrDefault("outfit", "default")));
    }

    @PostMapping("/chat")
    public Result<ChatReplyVO> chat(@Valid @RequestBody ChatReq req) {
        return Result.ok(agentService.chat(CurrentUser.require(), req.getMessage()));
    }
}
