package com.poetryisle.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class TreeHoleReq {

    @NotBlank(message = "写点什么再交给风吧")
    @Size(max = 500, message = "树洞留言最多 500 字")
    private String content;
}
