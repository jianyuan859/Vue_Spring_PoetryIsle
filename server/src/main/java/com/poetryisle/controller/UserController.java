package com.poetryisle.controller;

import com.poetryisle.common.PageResult;
import com.poetryisle.common.Result;
import com.poetryisle.service.PostService;
import com.poetryisle.vo.PostVO;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final PostService postService;

    public UserController(PostService postService) {
        this.postService = postService;
    }

    /** 浏览某个用户公开的全部作品 */
    @GetMapping("/{id}/posts")
    public Result<PageResult<PostVO>> posts(@PathVariable Long id,
                                            @RequestParam(defaultValue = "1") int page,
                                            @RequestParam(defaultValue = "10") int size) {
        return Result.ok(postService.list(null, "latest", id, null, page, size));
    }
}
