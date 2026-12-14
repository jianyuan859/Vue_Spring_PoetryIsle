package com.poetryisle.controller;

import com.poetryisle.common.Result;
import com.poetryisle.dto.TreeHoleReq;
import com.poetryisle.entity.TreeHole;
import com.poetryisle.service.TreeHoleService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/treehole")
public class TreeHoleController {

    private final TreeHoleService treeHoleService;

    public TreeHoleController(TreeHoleService treeHoleService) {
        this.treeHoleService = treeHoleService;
    }

    @GetMapping
    public Result<List<TreeHole>> latest(@RequestParam(defaultValue = "20") int limit) {
        return Result.ok(treeHoleService.latest(limit));
    }

    @PostMapping
    public Result<TreeHole> add(@Valid @RequestBody TreeHoleReq req) {
        return Result.ok(treeHoleService.add(req.getContent()));
    }
}
