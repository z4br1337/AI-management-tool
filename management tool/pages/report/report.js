const { analyzeIssues } = require('../../utils/ai')
const app = getApp()

Page({
  data: {
    loading: true,
    summary: '',
    chartData: [],
    tableData: []
  },

  async onShow() {
    this.setData({ loading: true })
    try {
      const issues = app.globalData.issues || []
      const result = await analyzeIssues(issues)
      this.setData({
        loading: false,
        summary: result.summary || '暂无分析摘要。',
        chartData: result.chartData || [],
        tableData: result.tableData || []
      })
    } catch (error) {
      this.setData({ loading: false, summary: '分析暂时不可用，请稍后重试。' })
      wx.showToast({ title: '分析失败', icon: 'none' })
    }
  }
})
