# NESSENT 工作站交互审计

## 项目结构

- 桌面入口 `index.html`，导航由 menu、nav、go 和 render 驱动。
- 手机入口 `mobile/index.html`，由 modules、showPage 和 showModule 驱动。
- `nessent/` 存放 SVG 示意素材，正式品牌图需企业提供。
- `demo-interactions.js` 负责两端共享的本地演示记录、表单反馈和弹窗。
- `mobile/module-views.js` 存放手机端其他模块的只读演示视图。修改桌面模块内容时需同步更新这些视图。
- Pages 工作流从 main 的 factory-platform 目录部署。

## 首轮问题与处理

| 问题 | 原因 | 处理 |
| --- | --- | --- |
| 手机模块进入错误页面 | 原 modules 将多个模块映射至 content、crm 或 more | 按模块名称打开对应视图，保留原有核心业务页面 |
| 桌面保存没有记录 | addProduct 仅提示，addLead 的 DOM 记录会随 render 消失 | 两端共享浏览器本地演示记录，保存后刷新列表 |
| 首页卡片无法操作 | 卡片没有点击处理 | 业务卡片进入产品中心，数字岗位卡片显示说明，支持键盘 |
| 发布任务按钮仅提示 | btn 默认处理仅显示通用提示 | 打开草稿表单并保存本地记录 |
| 表格操作为纯文本 | 预览、查看和审批没有交互元素 | 改为打开演示记录说明的按钮 |

桌面导航和两端 JavaScript 语法检查通过。所有记录均为本机浏览器演示数据，清除浏览器存储会丢失。审批弹窗仅展示说明，尚未实现真实审批流程。业务分类筛选和正式品牌图片仍待补充。

## 浏览器回归

在本目录执行 `npm install`，然后执行 `npx playwright install chromium` 和 `npm test`。如使用已安装的 Chrome，可通过 CHROME_PATH 环境变量指定可执行文件。

测试覆盖桌面 24 个导航、手机 23 个模块入口、产品和询盘保存、视频分镜生成、发布草稿弹窗、跨端本地产品显示、手机宽度、页面异常和资源请求。测试使用本地 HTTP 服务和隔离浏览器会话。

线上部署状态需在合并到 main 后检查 GitHub Actions 和 Pages。
