package com.poetryisle.controller;

import com.poetryisle.common.Result;
import com.poetryisle.service.SearchService;
import com.poetryisle.vo.SearchHitVO;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/search")
public class SearchController {

    private final SearchService searchService;

    public SearchController(SearchService searchService) {
        this.searchService = searchService;
    }

    @GetMapping
    public Result<List<SearchHitVO>> search(@RequestParam String q,
                                            @RequestParam(defaultValue = "10") int limit) {
        return Result.ok(searchService.search(q, Math.min(20, Math.max(1, limit))));
    }
}
