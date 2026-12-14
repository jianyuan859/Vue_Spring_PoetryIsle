package com.poetryisle.controller;

import com.poetryisle.common.Result;
import com.poetryisle.dto.LoginReq;
import com.poetryisle.dto.ProfileReq;
import com.poetryisle.dto.RegisterReq;
import com.poetryisle.entity.User;
import com.poetryisle.service.AuthService;
import com.poetryisle.vo.LoginVO;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public Result<LoginVO> register(@Valid @RequestBody RegisterReq req) {
        return Result.ok(authService.register(req));
    }

    @PostMapping("/login")
    public Result<LoginVO> login(@Valid @RequestBody LoginReq req) {
        return Result.ok(authService.login(req));
    }

    @GetMapping("/me")
    public Result<User> me() {
        return Result.ok(authService.me());
    }

    @PutMapping("/profile")
    public Result<User> updateProfile(@Valid @RequestBody ProfileReq req) {
        return Result.ok(authService.updateProfile(req));
    }
}
