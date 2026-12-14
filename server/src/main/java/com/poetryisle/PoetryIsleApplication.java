package com.poetryisle;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * ∞ + 诗行 · 服务端启动类
 */
@SpringBootApplication
@MapperScan("com.poetryisle.mapper")
public class PoetryIsleApplication {

    public static void main(String[] args) {
        SpringApplication.run(PoetryIsleApplication.class, args);
    }
}
