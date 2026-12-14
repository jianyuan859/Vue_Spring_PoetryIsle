package com.poetryisle.mapper;

import com.poetryisle.entity.ChatLog;
import org.apache.ibatis.annotations.Param;

import java.util.List;

public interface ChatLogMapper {

    int insert(ChatLog log);

    List<ChatLog> selectRecent(@Param("userId") Long userId, @Param("limit") int limit);
}
