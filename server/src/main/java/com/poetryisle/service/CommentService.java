package com.poetryisle.service;

import com.poetryisle.common.BizException;
import com.poetryisle.common.CurrentUser;
import com.poetryisle.entity.Comment;
import com.poetryisle.mapper.CommentMapper;
import com.poetryisle.mapper.PostMapper;
import com.poetryisle.vo.CommentVO;
import com.poetryisle.vo.PostVO;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CommentService {

    private final CommentMapper commentMapper;
    private final PostMapper postMapper;
    private final AgentService agentService;

    public CommentService(CommentMapper commentMapper, PostMapper postMapper, AgentService agentService) {
        this.commentMapper = commentMapper;
        this.postMapper = postMapper;
        this.agentService = agentService;
    }

    public List<CommentVO> list(Long postId) {
        return commentMapper.selectByPost(postId);
    }

    /**
     * 发表评论；评论里出现 @诗诗 时，诗诗会自动留下一条回复
     */
    @Transactional
    public List<CommentVO> add(Long postId, String content) {
        Long uid = CurrentUser.require();
        PostVO post = postMapper.selectDetail(postId, uid);
        if (post == null) {
            throw BizException.notFound("这篇作品");
        }

        Comment comment = new Comment();
        comment.setPostId(postId);
        comment.setUserId(uid);
        comment.setIsAgent(0);
        comment.setContent(content.trim());
        commentMapper.insert(comment);
        postMapper.incComment(postId);

        if (content.contains("@诗诗")) {
            String reply = agentService.commentReply(uid, postId, content, post);
            Comment agentComment = new Comment();
            agentComment.setPostId(postId);
            agentComment.setUserId(null);
            agentComment.setIsAgent(1);
            agentComment.setContent(reply);
            commentMapper.insert(agentComment);
            postMapper.incComment(postId);
        }
        return commentMapper.selectByPost(postId);
    }
}
