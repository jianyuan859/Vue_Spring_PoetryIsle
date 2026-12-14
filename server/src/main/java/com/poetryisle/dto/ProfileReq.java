package com.poetryisle.dto;

import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class ProfileReq {

    @Size(max = 20, message = "昵称最长 20 个字")
    private String nickname;

    @Size(max = 200, message = "个性签名最长 200 个字")
    private String bio;

    // 头像支持本地图片上传（前端压缩成 DataURL），因此放宽长度限制
    @Size(max = 20000, message = "头像数据过长")
    private String avatar;
}
