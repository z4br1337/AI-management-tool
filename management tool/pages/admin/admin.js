const { analyzeIssues } = require('../../utils/ai')
const app = getApp()

Page({
  data: {
    issues: [],
    todos: [],
    suggestions: [],
    loading: true
  },

  async onShow() {
    this.setData({ loading: true })
    try {
      const issues = app.globalData.issues || []
      const result = await analyzeIssues(issues)
      this.setData({
        issues,
        loading: false,
        todos: result.todoList || [],
        suggestions: issues.slice(0, 3).map((item) => `建议优先处理【${item.title}】并安排责任人跟进。`)
      })
    } catch (error) {
      this.setData({ issues: app.globalData.issues || [], loading: false, todos: [], suggestions: [] })
      wx.showToast({ title: '待办生成失败', icon: 'none' })
    }
  }
})
