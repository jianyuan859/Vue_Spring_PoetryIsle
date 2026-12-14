package com.poetryisle.controller;

import com.poetryisle.common.PageResult;
import com.poetryisle.common.Result;
import com.poetryisle.dto.CommentReq;
import com.poetryisle.dto.PostReq;
import com.poetryisle.service.CommentService;
import com.poetryisle.service.PostService;
import com.poetryisle.vo.CommentVO;
import com.poetryisle.vo.PostVO;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/posts")
public class PostController {

    private final PostService postService;
    private final CommentService commentService;

    public PostController(PostService postService, CommentService commentService) {
        this.postService = postService;
        this.commentService = commentService;
    }

    @GetMapping
    public Result<PageResult<PostVO>> list(@RequestParam(required = false) String type,
                                           @RequestParam(defaultValue = "latest") String sort,
                                           @RequestParam(required = false) Long authorId,
                                           @RequestParam(required = false) String keyword,
                                           @RequestParam(defaultValue = "1") int page,
                                           @RequestParam(defaultValue = "10") int size) {
        return Result.ok(postService.list(type, sort, authorId, keyword, page, size));
    }

    @GetMapping("/mine")
    public Result<PageResult<PostVO>> mine(@RequestParam(defaultValue = "1") int page,
                                           @RequestParam(defaultValue = "20") int size) {
        return Result.ok(postService.mine(page, size));
    }

    @GetMapping("/stats")
    public Result<Map<String, Object>> stats() {
        return Result.ok(postService.myStats());
    }

    @GetMapping("/{id}")
    public Result<PostVO> detail(@PathVariable Long id) {
        return Result.ok(postService.detail(id));
    }

    @PostMapping
    public Result<PostVO> create(@Valid @RequestBody PostReq req) {
        return Result.ok(postService.create(req));
    }

    @PutMapping("/{id}")
    public Result<PostVO> update(@PathVariable Long id, @Valid @RequestBody PostReq req) {
        return Result.ok(postService.update(id, req));
    }

    @DeleteMapping("/{id}")
    public Result<Void> delete(@PathVariable Long id) {
        postService.delete(id);
        return Result.ok();
    }

    @PostMapping("/{id}/like")
    public Result<Map<String, Object>> like(@PathVariable Long id) {
        return Result.ok(postService.toggleLike(id));
    }

    @GetMapping("/{id}/comments")
    public Result<List<CommentVO>> comments(@PathVariable Long id) {
        return Result.ok(commentService.list(id));
    }

    @PostMapping("/{id}/comments")
    public Result<List<CommentVO>> addComment(@PathVariable Long id,
                                              @Valid @RequestBody CommentReq req) {
        return Result.ok(commentService.add(id, req.getContent()));
    }
}
