package com.poetryisle.common;

/**
 * 当前请求的登录用户（由 JWT 拦截器写入，请求结束清理）
 */
public class CurrentUser {

    private static final ThreadLocal<Long> USER_ID = new ThreadLocal<>();
    private static final ThreadLocal<String> USERNAME = new ThreadLocal<>();

    public static void set(Long id, String username) {
        USER_ID.set(id);
        USERNAME.set(username);
    }

    public static Long idOrNull() {
        return USER_ID.get();
    }

    /** 需要登录的接口调用它，未登录直接抛 401 */
    public static Long require() {
        Long id = USER_ID.get();
        if (id == null) {
            throw BizException.unauthorized();
        }
        return id;
    }

    public static String username() {
        return USERNAME.get();
    }

    public static void clear() {
        USER_ID.remove();
        USERNAME.remove();
    }
}
