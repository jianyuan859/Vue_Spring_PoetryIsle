package com.poetryisle.common;

/**
 * 业务异常，由全局异常处理器转换成统一响应
 */
public class BizException extends RuntimeException {

    private final int code;

    public BizException(String message) {
        this(400, message);
    }

    public BizException(int code, String message) {
        super(message);
        this.code = code;
    }

    public int getCode() {
        return code;
    }

    public static BizException unauthorized() {
        return new BizException(401, "请先登录");
    }

    public static BizException forbidden() {
        return new BizException(403, "没有权限操作这条内容");
    }

    public static BizException notFound(String what) {
        return new BizException(404, what + "不存在或已被删除");
    }
}
