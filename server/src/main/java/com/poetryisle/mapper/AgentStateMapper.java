package com.poetryisle.mapper;

import com.poetryisle.entity.AgentState;
import org.apache.ibatis.annotations.Param;

public interface AgentStateMapper {

    AgentState findByUser(@Param("userId") Long userId);

    int insert(AgentState state);

    int updateHeartbeat(@Param("userId") Long userId,
                        @Param("seconds") int seconds,
                        @Param("day") java.time.LocalDate day);

    int updateOutfit(@Param("userId") Long userId, @Param("outfit") String outfit);
}
