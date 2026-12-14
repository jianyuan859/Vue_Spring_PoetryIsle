package com.poetryisle.mapper;

import com.poetryisle.entity.Post;
import com.poetryisle.vo.PostVO;
import org.apache.ibatis.annotations.Param;

import java.util.List;

public interface PostMapper {

    List<PostVO> selectList(@Param("type") String type,
                            @Param("sort") String sort,
                            @Param("authorId") Long authorId,
                            @Param("keyword") String keyword,
                            @Param("currentUserId") Long currentUserId,
                            @Param("offset") int offset,
                            @Param("limit") int limit);

    long countList(@Param("type") String type,
                   @Param("authorId") Long authorId,
                   @Param("keyword") String keyword,
                   @Param("currentUserId") Long currentUserId);

    PostVO selectDetail(@Param("id") Long id,
                        @Param("currentUserId") Long currentUserId);

    List<PostVO> selectAllPublic();

    int insert(Post post);

    int update(Post post);

    int delete(@Param("id") Long id);

    int incView(@Param("id") Long id);

    int incLike(@Param("id") Long id);

    int decLike(@Param("id") Long id);

    int incComment(@Param("id") Long id);

    long countByUser(@Param("userId") Long userId);

    long sumLikesByUser(@Param("userId") Long userId);
}
