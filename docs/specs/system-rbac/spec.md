# 系统用户 / 角色 / 菜单（Admin 消费）

## 目标

在 `/system` 维护用户、角色、权限、部门、菜单；与 API privilege 配置配合，避免「有菜单无接口」。

## 依赖契约

- Server：`blog-server/docs/specs/rbac/spec.md`、`auth/spec.md`
- 规则：`admin-03-route-permission-menu.mdc`

## 行为（B 端）

- 菜单与路由、权限码三项变更须一致
- 动态路由：刷新后与首次登录均可恢复可访问菜单
- 隐藏菜单 ≠ 无 API 权限；安全以后端 privilege 为准

## 验收

- [ ] 改角色权限后，对应用户菜单与接口 403 边界正确
- [ ] 新增菜单项在文档 `admin-map.md` 可查
