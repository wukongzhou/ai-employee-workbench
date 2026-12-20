# 数字员工 AI 工作台（模块化演示）

一个可直接在浏览器运行的单页 AI 营销工作台原型。无需安装依赖，打开 `index.html` 即可体验。

## 当前演示模块
- Bot 任务台：自然语言需求、分步任务与人工确认
- 内容创作：中英文案、海报布局示意、短视频脚本
- 独立站：产品页草稿与询盘表单
- 发布队列：渠道审核状态演示
- 询盘与客户：需求缺项、回复草稿、跟进状态
- 数据周报：示例访问数据和渠道汇总
- 产品资料：统一产品信息来源
- 模型与渠道：GPT / Gemini 路由偏好、国内及海外渠道占位
- 开发者接口：模块结构、接口目录和 AI 修改约定

## 本地运行
直接双击 `index.html`，或在项目目录运行：

```bash
python -m http.server 8080
```

然后访问 `http://localhost:8080`。

## 接入真实后端
在 `index.html` 顶部找到：

```js
const CONFIG = { BRAND: '数字员工工作台', API_BASE: '' };
```

将 `API_BASE` 设置为后端 API 根地址。页面会把 `api.call('a.b', payload)` 转换为 `POST /a/b`，请求体为 JSON。后端需提供 `state` 接口并返回完整页面状态。接口清单见 [API_CONTRACT.md](API_CONTRACT.md)。

> 当前页面默认是本地 MOCK 演示。连接按钮、发布、发送等操作不会真的调用第三方平台。真实部署时需由后端实现鉴权、权限校验、日志、幂等和平台 OAuth。

## 模块扩展
- 页面渲染模块：`V.xxx`
- 导航配置：`MODS`
- 首页模块介绍：`CAPS`
- 演示业务处理器：`MOCK`
- 表单动作：`FORM`
- 点击动作：`ACT`
- 统一请求适配器：`api.call()`

新增模块时请同时更新 `MODS`、`CAPS`、`V`，需要业务操作时再增加 `MOCK` / `FORM` / `ACT`。

## GitHub 协作
1. 在 GitHub 新建一个仓库，例如 `ai-workbench`。
2. 上传本目录内的 `index.html`、`README.md`、`API_CONTRACT.md`。
3. 后续让其他 AI 先读取 README 和 API 合约，再在分支中修改，提交 Pull Request。
4. 不要把 API Key、OAuth Secret、数据库密码写入前端或提交到仓库；密钥只放在后端环境变量中。

## 当前边界
这是可交互的产品原型，不是已接入真实模型或真实社媒发布的生产系统。模型名称和渠道连接状态是演示配置，需由真实后端替换。


## 智链出海 · 工厂 AI 全链路工作站

本仓库新增 `factory-platform/` 演示站，覆盖出海营销、销售 CRM、AI 数字员工、工厂运营、经营驾驶舱，并新增 **AI短视频创作工坊**（分镜、提示词与任务队列演示）。

### 在线演示
部署完成后访问： https://wukongzhou.github.io/ai-employee-workbench/

### 本地运行
直接打开 `factory-platform/index.html`，或在仓库根目录运行：

```bash
python -m http.server 8080
```

然后访问 `http://localhost:8080/factory-platform/`。

### 当前能力边界
这是公开可访问的前端交互原型。业务数据为模拟数据，表单和生成按钮不会真实调用模型、视频生成平台、社媒渠道、ERP/MES或工厂设备。AI短视频工坊目前可生成演示分镜和提示词；真实视频渲染需后端服务、视频模型API与安全密钥管理。禁止把API Key写入前端或提交到仓库。
