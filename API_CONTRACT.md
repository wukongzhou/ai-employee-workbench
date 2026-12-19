# API 合约（v1）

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
| `settings.set` | `/settings/set` | `{ "model": "auto" }` | 更新模型偏好 |
| `product.add` | `/product/add` | `{ "name": "...", "pts": ["..."], "price": "..." }` | 新增产品 |
| `content.generate` | `/content/generate` | `{ "productId": "p1", "type": "copy", "lang": "zh" }` | 生成内容草稿 |
| `content.queue` | `/content/queue` | `{ "id": "draft_id", "channels": ["douyin"] }` | 加入发布队列 |
| `post.decide` | `/post/decide` | `{ "id": "post_id", "approve": true }` | 审核发布项 |
| `site.generate` | `/site/generate` | `{ "productId": "p1", "lang": "zh" }` | 生成站点草稿 |
| `site.publish` | `/site/publish` | `{}` | 发布站点 |
| `inquiry.add` | `/inquiry/add` | `{ "who": "...", "need": "..." }` | 新增询盘 |
| `inquiry.reply` | `/inquiry/reply` | `{ "id": "inquiry_id" }` | 生成回复草稿 |
| `inquiry.update` | `/inquiry/update` | `{ "id": "inquiry_id", "patch": {} }` | 更新询盘 |
| `channel.connect` | `/channel/connect` | `{ "id": "channel_id" }` | 连接状态操作 |
| `report.review` | `/report/review` | `{}` | 生成复盘建议 |
| `bot.run` | `/bot/run` | `{ "text": "...", "model": "auto" }` | 自然语言任务编排 |
| `task.decide` | `/task/decide` | `{ "id": "task_id", "approve": true }` | 确认或驳回任务 |

## 状态对象
`state` 响应应包含以下顶层字段：

```json
{
  "settings": {},
  "products": [],
  "drafts": [],
  "posts": [],
  "tasks": [],
  "site": {},
  "inquiries": [],
  "channels": [],
  "report": {}
}
```

字段结构可参考 `SEED` 常量。生产后端可扩展字段，但应保持现有字段向后兼容。

## 重要安全要求
- 前端不能保存模型 API Key、社媒 Token 或数据库密码。
- 所有发布、发送、删除等外部副作用必须在服务端再次校验用户权限。
- 发布接口应支持幂等键，避免重复发布。
- 将“演示成功”和“真实平台成功”分开记录和展示。
- 不信任浏览器传入的 `approve`、`owner`、`status` 等字段，服务端必须自行校验业务状态。
