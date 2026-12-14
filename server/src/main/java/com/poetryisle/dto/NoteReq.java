package com.poetryisle.dto;

import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class NoteReq {

    @Size(max = 2000, message = "便签最多 2000 字")
    private String content;

    @Size(max = 60, message = "颜色值过长")
    private String color;
}
