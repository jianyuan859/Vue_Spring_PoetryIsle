package com.poetryisle.vo;

import com.poetryisle.entity.User;
import lombok.Data;

@Data
public class LoginVO {

    private String token;
    private User user;
}
