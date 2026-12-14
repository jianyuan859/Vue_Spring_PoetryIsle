package com.poetryisle.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class ChatReq {

    @NotBlank(message = "想对诗诗说什么？")
    @Size(max = 500, message = "消息最多 500 字")
    private String message;
}
