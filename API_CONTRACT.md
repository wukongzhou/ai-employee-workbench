# API 合约（v2）

## 通用约定
- 请求方法：`POST`
- 请求类型：`application/json`
- 路径：接口名中的 `.` 替换为 `/`，例如 `content.generate` → `/content/generate`
- 成功响应：JSON；业务操作建议返回 `{ "ok": true }`
- `state` 必须返回完整状态对象，前端在每次操作后重新读取它。
- 生产环境必须启用 HTTPS、身份认证、权限校验、速率限制、审计日志和输入校验。

## 接口目录

| 接口名 | HTTP 路径 | 请求体 | 说明 |
|---|---|---|---|
| `state` | `/state` | `{}` | 返回完整工作台状态 |
| `state.reset` | `/state/reset` | `{}` | 重置演示数据（生产环境应禁用或严格限制权限） |
| `settings.set` | `/settings/set` | `{ "model": "auto" }` | 更新模型偏好：`auto` / `gpt` / `gemini` |
| `usage.clear` | `/usage/clear` | `{}` | 清零模型用量统计 |
| `product.add` | `/product/add` | `{ "name": "...", "pts": ["..."], "price": "..." }` | 新增产品 |
| `product.delete` | `/product/delete` | `{ "id": "p1" }` | 删除产品（至少保留一个） |
| `content.generate` | `/content/generate` | `{ "productId": "p1", "type": "copy", "lang": "zh", "tone": "pro" }` | 生成内容草稿；`type`：`copy` / `poster` / `video`；`tone`：`pro` / `warm` / `promo` |
| `content.queue` | `/content/queue` | `{ "id": "draft_id", "channels": ["douyin"] }` | 加入发布队列 |
| `draft.update` | `/draft/update` | `{ "id": "draft_id", "patch": {} }` | 编辑或确认草稿 |
| `draft.regen` | `/draft/regen` | `{ "id": "draft_id" }` | 换一版 |
| `draft.delete` | `/draft/delete` | `{ "id": "draft_id" }` | 删除草稿及其队列项 |
| `post.decide` | `/post/decide` | `{ "id": "post_id", "approve": true }` | 审核发布项 |
| `post.update` | `/post/update` | `{ "id": "post_id", "patch": { "when": "立即" } }` | 修改排期 |
| `post.bulk` | `/post/bulk` | `{ "approve": true }` | 批量通过或驳回待审核项 |
| `post.clear` | `/post/clear` | `{}` | 清理已完成发布项 |
| `site.generate` | `/site/generate` | `{ "productId": "p1", "lang": "zh" }` | 生成站点草稿 |
| `site.set` | `/site/set` | `{ "theme": "#5b45e6", "published": false }` | 更新站点设置或下线 |
| `site.publish` | `/site/publish` | `{}` | 发布站点 |
| `inquiry.add` | `/inquiry/add` | `{ "who": "...", "need": "..." }` | 独立站表单新增询盘 |
| `inquiry.new` | `/inquiry/new` | `{ "who": "...", "qty": "...", "need": "..." }` | 手动录入询盘 |
| `inquiry.reply` | `/inquiry/reply` | `{ "id": "inquiry_id" }` | 生成回复草稿（中英） |
| `inquiry.update` | `/inquiry/update` | `{ "id": "inquiry_id", "patch": {} }` | 更新阶段、负责人等 |
| `inquiry.note` | `/inquiry/note` | `{ "id": "inquiry_id", "text": "..." }` | 添加跟进备注 |
| `channel.connect` | `/channel/connect` | `{ "id": "channel_id" }` | 连接/断开渠道（真实环境走 OAuth） |
| `report.review` | `/report/review` | `{}` | 生成复盘建议 |
| `bot.run` | `/bot/run` | `{ "text": "...", "model": "auto" }` | 自然语言任务编排；返回 `{ "task": {...} }`，含实际使用的 `model` |
| `task.decide` | `/task/decide` | `{ "id": "task_id", "approve": true }` | 确认或打回任务 |
| `task.regen` | `/task/regen` | `{ "id": "task_id" }` | 重新生成任务结果 |
| `task.delete` | `/task/delete` | `{ "id": "task_id" }` | 删除任务 |

## 状态对象
`state` 响应应包含以下顶层字段：

```json
{
  "settings": { "model": "auto" },
  "usage": { "openai": 0, "gemini": 0 },
  "products": [],
  "drafts": [],
  "posts": [],
  "tasks": [],
  "site": { "productId": "p1", "lang": "zh", "generated": false, "published": false, "theme": "#5b45e6" },
  "inquiries": [],
  "channels": [],
  "report": { "lab": {}, "visits": {}, "leads": {}, "rows": [] }
}
```

字段结构以 `js/data.js` 中的 `SEED` 为准。补充字段：`drafts[].tn`（版本序号）、`posts[].when`（排期）、`inquiries[].notes`（跟进备注）、`tasks[].model`（实际使用的模型）。生产后端可扩展字段，但应保持现有字段向后兼容。

## 模型路由约定
- 只接 GPT 与 Gemini；`model` 取 `auto` / `gpt` / `gemini`。
- `auto` 时由后端按任务类型选择模型，主模型失败自动切到另一家，并把实际使用的模型和 token 用量写回 `tasks[].model` 与 `usage`。
- 模型 API Key 只放后端环境变量，前端不保存。

## 重要安全要求
- 前端不能保存模型 API Key、社媒 Token 或数据库密码。
- 所有发布、发送、删除等外部副作用必须在服务端再次校验用户权限。
- 发布接口应支持幂等键，避免重复发布。
- 将“演示成功”和“真实平台成功”分开记录和展示。
- 不信任浏览器传入的 `approve`、`owner`、`status` 等字段，服务端必须自行校验业务状态。
