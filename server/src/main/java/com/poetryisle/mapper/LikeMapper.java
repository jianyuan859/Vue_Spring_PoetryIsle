package com.poetryisle.mapper;

import org.apache.ibatis.annotations.Param;

public interface LikeMapper {

    int count(@Param("userId") Long userId, @Param("postId") Long postId);

    int insert(@Param("userId") Long userId, @Param("postId") Long postId);

    int delete(@Param("userId") Long userId, @Param("postId") Long postId);
}
