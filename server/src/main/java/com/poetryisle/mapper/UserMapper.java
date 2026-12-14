package com.poetryisle.mapper;

import com.poetryisle.entity.User;
import org.apache.ibatis.annotations.Param;

public interface UserMapper {

    User findByUsername(@Param("username") String username);

    User findById(@Param("id") Long id);

    int insert(User user);

    int updateProfile(@Param("id") Long id,
                      @Param("nickname") String nickname,
                      @Param("bio") String bio,
                      @Param("avatar") String avatar);

    int touchLogin(@Param("id") Long id);
}
