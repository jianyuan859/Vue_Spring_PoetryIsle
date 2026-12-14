package com.poetryisle.service;

import com.poetryisle.common.BizException;
import com.poetryisle.common.CurrentUser;
import com.poetryisle.dto.LoginReq;
import com.poetryisle.dto.ProfileReq;
import com.poetryisle.dto.RegisterReq;
import com.poetryisle.entity.User;
import com.poetryisle.mapper.UserMapper;
import com.poetryisle.util.JwtUtil;
import com.poetryisle.vo.LoginVO;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    /** 与原前端一致的默认头像 */
    public static final String DEFAULT_AVATAR =
            "https://c-ssl.dtstatic.com/uploads/blog/202405/18/pGSpzdnQcBN6jNm.thumb.400_0.jpeg";

    private final UserMapper userMapper;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthService(UserMapper userMapper, PasswordEncoder passwordEncoder, JwtUtil jwtUtil) {
        this.userMapper = userMapper;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    @Transactional
    public LoginVO register(RegisterReq req) {
        if (userMapper.findByUsername(req.getUsername()) != null) {
            throw new BizException("这个用户名已经被占用了，换一个吧");
        }
        User user = new User();
        user.setUsername(req.getUsername().trim());
        user.setPassword(passwordEncoder.encode(req.getPassword()));
        user.setNickname(req.getNickname() == null || req.getNickname().isBlank()
                ? req.getUsername().trim() : req.getNickname().trim());
        user.setAvatar(DEFAULT_AVATAR);
        user.setBio("愿每一份心事，都能被写成诗");
        user.setRole("USER");
        userMapper.insert(user);
        userMapper.touchLogin(user.getId());
        user.setLastLoginAt(java.time.LocalDateTime.now());

        LoginVO vo = new LoginVO();
        vo.setToken(jwtUtil.generate(user.getId(), user.getUsername()));
        vo.setUser(user);
        return vo;
    }

    public LoginVO login(LoginReq req) {
        User user = userMapper.findByUsername(req.getUsername().trim());
        if (user == null || !passwordEncoder.matches(req.getPassword(), user.getPassword())) {
            throw new BizException("用户名或密码不对，再试一次？");
        }
        userMapper.touchLogin(user.getId());
        user.setLastLoginAt(java.time.LocalDateTime.now());

        LoginVO vo = new LoginVO();
        vo.setToken(jwtUtil.generate(user.getId(), user.getUsername()));
        vo.setUser(user);
        return vo;
    }

    public User me() {
        Long id = CurrentUser.require();
        User user = userMapper.findById(id);
        if (user == null) {
            throw BizException.unauthorized();
        }
        return user;
    }

    @Transactional
    public User updateProfile(ProfileReq req) {
        Long id = CurrentUser.require();
        userMapper.updateProfile(id, req.getNickname(), req.getBio(), req.getAvatar());
        return userMapper.findById(id);
    }
}
