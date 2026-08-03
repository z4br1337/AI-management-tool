// app.js — AI服务工具 小程序入口
App({
  globalData: {
    // DeepSeek v4 接口预留：在 utils/ai.js 中统一调用
    deepseekApiKey: '', // TODO: 上线前从安全的后端/云函数注入，切勿硬编码
    deepseekBaseUrl: 'https://api.deepseek.com/v1',
    deepseekModel: 'deepseek-v4',
    // 暂存当前用户上报的问题（demo 用本地缓存）
    userInfo: null,
    location: null
  },

  onLaunch() {
    this.loadIssues()
  },

  onError(message) {
    console.error('[AI服务工具]', message)
  },

  // 本地缓存键
  STORAGE_KEY: 'ai_service_issues',

  loadIssues() {
    try {
      const data = wx.getStorageSync(this.STORAGE_KEY)
      this.globalData.issues = Array.isArray(data) ? data : []
    } catch (e) {
      this.globalData.issues = []
      console.warn('[AI服务工具] 无法读取本地数据', e)
    }
  },

  saveIssues(issues) {
    this.globalData.issues = issues || []
    try {
      wx.setStorageSync(this.STORAGE_KEY, issues)
    } catch (e) {
      // 忽略写入异常
    }
  }
})
