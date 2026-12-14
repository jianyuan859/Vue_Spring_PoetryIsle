package com.poetryisle.config;

import com.poetryisle.common.CurrentUser;
import com.poetryisle.util.JwtUtil;
import io.jsonwebtoken.Claims;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

/**
 * 从 Authorization: Bearer xxx 中还原登录用户。
 * 这里不拦截游客，公开内容任何人都能浏览；需要登录的接口在 Service 里用 CurrentUser.require() 判断。
 */
@Component
public class JwtInterceptor implements HandlerInterceptor {

    private final JwtUtil jwtUtil;

    public JwtInterceptor(JwtUtil jwtUtil) {
        this.jwtUtil = jwtUtil;
    }

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) {
        String header = request.getHeader("Authorization");
        if (header != null && header.startsWith("Bearer ")) {
            Claims claims = jwtUtil.parse(header.substring(7).trim());
            if (claims != null) {
                Number uid = claims.get("uid", Number.class);
                if (uid != null) {
                    CurrentUser.set(uid.longValue(), claims.getSubject());
                }
            }
        }
        return true;
    }

    @Override
    public void afterCompletion(HttpServletRequest request, HttpServletResponse response, Object handler, Exception ex) {
        CurrentUser.clear();
    }
}
