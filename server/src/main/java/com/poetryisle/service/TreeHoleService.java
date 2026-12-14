package com.poetryisle.service;

import com.poetryisle.common.CurrentUser;
import com.poetryisle.entity.TreeHole;
import com.poetryisle.mapper.TreeHoleMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * 共鸣树洞：内容对所有人可见，但不展示作者，只保留 user_id 便于统计
 */
@Service
public class TreeHoleService {

    private final TreeHoleMapper treeHoleMapper;

    public TreeHoleService(TreeHoleMapper treeHoleMapper) {
        this.treeHoleMapper = treeHoleMapper;
    }

    public List<TreeHole> latest(int limit) {
        return treeHoleMapper.selectLatest(Math.min(50, Math.max(1, limit)));
    }

    @Transactional
    public TreeHole add(String content) {
        TreeHole hole = new TreeHole();
        hole.setUserId(CurrentUser.idOrNull());
        hole.setContent(content.trim());
        treeHoleMapper.insert(hole);
        return hole;
    }
}
