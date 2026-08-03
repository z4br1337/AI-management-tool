# AI服务工具 Demo

这是一个面向居民问题上报场景的微信小程序 Demo，核心目标是：

- 居民在线提交问题、图片、位置等信息
- 将问题推送给 AI 进行总结归纳
- 生成报表数据，例如饼图数据、表格数据
- 在管理员端自动生成待办清单和参考解决方案
- 预留 DeepSeek v4 API 接口，方便后续接入真实 AI 服务

## 当前技术栈

- 微信小程序原生框架
- WXML / WXSS / JavaScript
- 本地缓存模拟数据流
- `utils/ai.js` 预留真实 AI 接口

## 页面结构

- `pages/index/index`：居民上报入口
- `pages/report/report`：AI 数据报表
- `pages/admin/admin`：管理员待办清单

## 核心数据流

1. 居民在首页提交问题、位置和图片
2. 数据先保存到本地缓存，Demo 阶段用于联调
3. 报表页调用 `analyzeIssues()` 获取 AI 结构化分析
4. 管理员端根据分析结果生成 ToDo 和解决建议

## DeepSeek v4 接口预留

接口配置集中在 `app.js` 和 `utils/ai.js`：

- `globalData.deepseekBaseUrl`
- `globalData.deepseekModel`
- `globalData.deepseekApiKey`

当前 Demo 默认走 mock 分析结果；当注入 `deepseekApiKey` 后，可切换到真实接口调用。

## 后续建议

- 接入云开发或后端服务，替代本地缓存
- 增加登录与角色区分
- 增加图片上传到云存储
- 增加 AI 返回 JSON 结构校验
- 使用图表组件渲染真实饼图和趋势图
- 在管理员端增加工单状态流转
