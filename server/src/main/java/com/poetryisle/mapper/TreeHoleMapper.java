package com.poetryisle.mapper;

import com.poetryisle.entity.TreeHole;
import org.apache.ibatis.annotations.Param;

import java.util.List;

public interface TreeHoleMapper {

    List<TreeHole> selectLatest(@Param("limit") int limit);

    int insert(TreeHole treeHole);
}
