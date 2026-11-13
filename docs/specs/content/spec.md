# 内容管理（Admin 消费）

## 目标

运营可在后台管理文章、分类、标签与资源文件。

## 依赖契约

- Server：`blog-server/docs/specs/article/spec.md`
- 页面：`src/views` content 相关；路由 `content` 模块
- 地图：`docs/admin-map.md`

## 行为（B 端）

- 列表：分页、筛选；只渲染接口 `data` 字段
- 编辑：Markdown 编辑器与 C 端同文章 API 时保持字段兼容
- 401 → 重登；403 → 无权限提示并阻断提交
- 删除/状态变更后列表与 C 端可见性一致（按文章状态规则）

## 验收

- [ ] 超管可完成文章 CRUD 主路径
- [ ] 无权限角色看不到或无法提交受控操作
- [ ] 字段缺失时不白屏（兼容可选字段）
