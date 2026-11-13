# blog-admin 菜单与路由地图

给 Agent / 协作者快速定位后台入口。深度叙述亦可参考 server 自文档 `docs/self-doc/articles/05-admin-map.md`。

## 本地

- 启动：`npm run dev` → http://localhost:9856
- API：`blog-server` `http://127.0.0.1:5000/api/v1`
- 超管：`18888888888` / `super`

## 模块一览

路由定义：`src/router/routes/modules/*.ts`。侧栏菜单与后端 `menu` + RBAC 同步；**菜单 ≠ API privilege**（见 `blog-server/docs/specs/rbac/spec.md`）。

| 路由模块文件 | 路径前缀 | 典型能力 |
|--------------|----------|----------|
| `dashboard.ts` | `/dashboard` | 工作台、数据相关入口 |
| `content.ts` | `/content` | 文章、分类、标签、资源文件 |
| `interaction.ts` | `/interaction` | 评论、留言板、友链 |
| `system.ts` | `/system` | 用户、角色、权限、部门、菜单 |
| `security.ts` | `/security` | 敏感词与审核 |
| `ops-tools.ts` | `/ops-tools` | 操作日志、定时任务等 |
| `ext-apps.ts` | `/ext-apps` | 支付订单、**RPG 运营**子页 |
| `user.ts` | `/userset` | 管理员个人设置 |

### 数据大屏

- 路径：`/datascreen`（全屏）
- 说明：访问/发文趋势等；见 `src/views/.../datascreen` 内 README（若有）

### RPG 运营（ext-apps）

- 视图：`src/views/rpg/*`（成就、任务、奖池、用户数据、物品、活动、公会、社交流水等）
- 角色：通常 `meta.roles` 含超级管理员 / 管理员（`'1'` / `'2'`）；作者默认不进
- 充值：订单筛 `bizType=rpg_recharge`；手工补钻走 server 履约接口并可能 WS 通知 C 端

## 角色 meta（路由）

| meta.roles | 含义 |
|------------|------|
| `'1'` | 超级管理员 |
| `'2'` | 管理员 |
| `'3'` | 作者（部分列表） |

权限控制优先用后端返回的权限码，避免页面内写死角色分支（见 `admin-03-route-permission-menu.mdc`）。

## 新增页面检查

1. `src/router/routes/modules/` 注册路由  
2. 后端 menu / 权限 SQL（server patches）  
3. `src/api` 封装与表格/表单页  
4. 更新本文件对应行  
5. 跨端行为 → `blog-server/docs/specs` + `docs/changes`

## 相关规格

- 消费侧：[docs/specs/README.md](./specs/README.md)
- Server：[../blog-server/docs/specs/](../../blog-server/docs/specs/)（工作区相对路径）
