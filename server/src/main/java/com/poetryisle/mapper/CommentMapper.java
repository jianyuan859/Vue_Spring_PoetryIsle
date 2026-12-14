package com.poetryisle.mapper;

import com.poetryisle.entity.Comment;
import com.poetryisle.vo.CommentVO;
import org.apache.ibatis.annotations.Param;

import java.util.List;

public interface CommentMapper {

    List<CommentVO> selectByPost(@Param("postId") Long postId);

    int insert(Comment comment);

    int countByPost(@Param("postId") Long postId);
}
