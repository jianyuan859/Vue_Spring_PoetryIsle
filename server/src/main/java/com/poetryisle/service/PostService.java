package com.poetryisle.service;

import com.poetryisle.common.BizException;
import com.poetryisle.common.CurrentUser;
import com.poetryisle.common.PageResult;
import com.poetryisle.dto.PostReq;
import com.poetryisle.entity.Post;
import com.poetryisle.mapper.LikeMapper;
import com.poetryisle.mapper.PostMapper;
import com.poetryisle.vo.PostVO;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class PostService {

    private final PostMapper postMapper;
    private final LikeMapper likeMapper;
    private final SearchService searchService;

    public PostService(PostMapper postMapper, LikeMapper likeMapper, SearchService searchService) {
        this.postMapper = postMapper;
        this.likeMapper = likeMapper;
        this.searchService = searchService;
    }

    public PageResult<PostVO> list(String type, String sort, Long authorId, String keyword, int page, int size) {
        int safePage = Math.max(1, page);
        int safeSize = Math.min(50, Math.max(1, size));
        Long uid = CurrentUser.idOrNull();
        List<PostVO> list = postMapper.selectList(type, sort, authorId, keyword, uid,
                (safePage - 1) * safeSize, safeSize);
        long total = postMapper.countList(type, authorId, keyword, uid);
        return new PageResult<>(list, total, safePage, safeSize);
    }

    public PostVO detail(Long id) {
        PostVO vo = postMapper.selectDetail(id, CurrentUser.idOrNull());
        if (vo == null) {
            throw BizException.notFound("这篇作品");
        }
        if (vo.getIsPublic() == null || vo.getIsPublic() == 0) {
            Long uid = CurrentUser.idOrNull();
            if (uid == null || !uid.equals(vo.getUserId())) {
                throw BizException.notFound("这篇作品");
            }
        }
        postMapper.incView(id);
        vo.setViewCount((vo.getViewCount() == null ? 0 : vo.getViewCount()) + 1);
        return vo;
    }

    @Transactional
    public PostVO create(PostReq req) {
        Long uid = CurrentUser.require();
        Post post = new Post();
        post.setUserId(uid);
        post.setType(req.getType());
        post.setTitle(req.getTitle());
        post.setContent(req.getContent().trim());
        post.setImageUrl(req.getImageUrl());
        post.setTag(req.getTag());
        post.setIsPublic(Boolean.TRUE.equals(req.getIsPublic()) ? 1 : 0);
        postMapper.insert(post);
        searchService.invalidate();
        return postMapper.selectDetail(post.getId(), uid);
    }

    @Transactional
    public PostVO update(Long id, PostReq req) {
        Long uid = CurrentUser.require();
        PostVO existing = postMapper.selectDetail(id, uid);
        if (existing == null) {
            throw BizException.notFound("这篇作品");
        }
        if (!existing.getUserId().equals(uid)) {
            throw BizException.forbidden();
        }
        Post post = new Post();
        post.setId(id);
        post.setType(req.getType());
        post.setTitle(req.getTitle());
        post.setContent(req.getContent().trim());
        post.setImageUrl(req.getImageUrl());
        post.setTag(req.getTag());
        post.setIsPublic(Boolean.TRUE.equals(req.getIsPublic()) ? 1 : 0);
        postMapper.update(post);
        searchService.invalidate();
        return postMapper.selectDetail(id, uid);
    }

    @Transactional
    public void delete(Long id) {
        Long uid = CurrentUser.require();
        PostVO existing = postMapper.selectDetail(id, uid);
        if (existing == null) {
            throw BizException.notFound("这篇作品");
        }
        if (!existing.getUserId().equals(uid)) {
            throw BizException.forbidden();
        }
        postMapper.delete(id);
        searchService.invalidate();
    }

    /**
     * 点赞 / 取消点赞。返回最新状态，前端直接刷新按钮
     */
    @Transactional
    public Map<String, Object> toggleLike(Long postId) {
        Long uid = CurrentUser.require();
        PostVO post = postMapper.selectDetail(postId, uid);
        if (post == null) {
            throw BizException.notFound("这篇作品");
        }
        boolean liked;
        if (likeMapper.count(uid, postId) > 0) {
            likeMapper.delete(uid, postId);
            postMapper.decLike(postId);
            liked = false;
        } else {
            likeMapper.insert(uid, postId);
            postMapper.incLike(postId);
            liked = true;
        }
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("liked", liked);
        result.put("likeCount", Math.max(0, (post.getLikeCount() == null ? 0 : post.getLikeCount()) + (liked ? 1 : -1)));
        return result;
    }

    public PageResult<PostVO> mine(int page, int size) {
        Long uid = CurrentUser.require();
        return list(null, "latest", uid, null, page, size);
    }

    public Map<String, Object> myStats() {
        Long uid = CurrentUser.require();
        Map<String, Object> stats = new LinkedHashMap<>();
        stats.put("postCount", postMapper.countByUser(uid));
        stats.put("likeCount", postMapper.sumLikesByUser(uid));
        return stats;
    }
}
