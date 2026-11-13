# blog-admin — Agent 入口

Vue3 + Arco Design 博客**管理后台**（MIT）。API 来自 `blog-server`。工作区根打开时须同时遵守 `myGithub/.cursor/rules/`。

## 技术栈与端口

| 项 | 值 |
|----|-----|
| 栈 | Vue 3 · TypeScript · Vite · Arco Design · Pinia |
| 本地 | `http://localhost:9856` |
| 启动 | `npm run dev` |
| 后端 | `blog-server` → `http://127.0.0.1:5000/api/v1` |
| 联调账号 | `18888888888` / `super`（超管） |

页面层只消费响应里的 `data`。401 重登；403 提示无权限并阻断。验证用 Vite 结束后必须关进程，勿占 9856。

## 目录速查

| 路径 | 用途 |
|------|------|
| `src/views/` | 业务页面 |
| `src/api/` | 接口封装 |
| `src/router/routes/modules/` | 路由模块（与菜单/权限一致） |
| `src/components/`、`src/hooks/`、`src/utils/` | 复用 UI / 逻辑 |
| `docs/admin-map.md` | **菜单 ↔ 路由 ↔ 角色** 地图 |
| `docs/specs/` | 管理端消费侧薄规格（指向 server 契约） |

## 必读规则

- 结构 / API / 路由权限菜单：`admin-01` ~ `admin-03`
- Store / 表格表单页：`admin-04` ~ `admin-05`
- 联调：`admin-06-joint-debug.mdc`
- 注释：`admin-07-commenting-hard-requirement.mdc`
- 提交：`admin-09-commit-message.mdc`（Conventional Commits + **中文 subject**）
- 跨仓：`.cursor/rules/cross-repo-change-checklist.mdc` + `feature-doc-sync.mdc`

## 新页面 / 改后台能力时

1. **同时**确认：路由注册、菜单/后端 menu、权限码（勿只加视图）。
2. 权限依赖后端返回的 privilege，不在页面硬编码角色分支。
3. 表格/表单遵循 `admin-05`；字段与 server 对齐，新增字段保持可选兼容。
4. 若改的是 server API：先看 `blog-server/docs/specs/` 与跨仓清单，勿只改 admin。
5. 更新 `docs/admin-map.md`（新模块/菜单时）。

## 提交

```
<type>(<scope>): <中文简述>
```

示例：`feat(rpg): 增加抽奖池配置筛选项`。细则见 `admin-09-commit-message.mdc`。
