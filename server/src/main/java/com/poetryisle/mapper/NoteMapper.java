package com.poetryisle.mapper;

import com.poetryisle.entity.HandbookNote;
import org.apache.ibatis.annotations.Param;

import java.time.LocalDate;
import java.util.List;

public interface NoteMapper {

    List<HandbookNote> selectByMonth(@Param("userId") Long userId,
                                     @Param("start") LocalDate start,
                                     @Param("end") LocalDate end);

    HandbookNote selectByDate(@Param("userId") Long userId, @Param("date") LocalDate date);

    int upsert(HandbookNote note);

    int delete(@Param("userId") Long userId, @Param("date") LocalDate date);
}
