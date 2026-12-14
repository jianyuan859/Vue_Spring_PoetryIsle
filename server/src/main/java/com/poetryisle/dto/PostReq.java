package com.poetryisle.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class PostReq {

    @NotBlank(message = "请选择作品类型")
    @Pattern(regexp = "^(poem|story)$", message = "类型只能是 poem 或 story")
    private String type;

    @Size(max = 120, message = "标题最长 120 个字")
    private String title;

    @NotBlank(message = "内容不能为空")
    @Size(max = 5000, message = "内容最多 5000 字")
    private String content;

    @Size(max = 300, message = "图片地址过长")
    private String imageUrl;

    @Size(max = 100, message = "标签最长 100 个字")
    private String tag;

    /** 默认公开 */
    private Boolean isPublic = Boolean.TRUE;
}
