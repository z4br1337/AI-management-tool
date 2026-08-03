const app = getApp()

Page({
  data: {
    title: 'AI服务工具',
    categories: ['环境卫生', '市政设施', '噪音扰民', '安全隐患', '其他'],
    selectedCategory: '环境卫生',
    issueTitle: '',
    issueDesc: '',
    location: '',
    images: [],
    issues: [],
    submitting: false
  },

  onShow() {
    this.loadIssues()
  },

  loadIssues() {
    const issues = app.globalData.issues || []
    this.setData({ issues })
  },

  onChooseCategory(e) {
    this.setData({ selectedCategory: e.currentTarget.dataset.category })
  },

  onTitleInput(e) {
    this.setData({ issueTitle: e.detail.value })
  },

  onDescInput(e) {
    this.setData({ issueDesc: e.detail.value })
  },

  onLocationInput(e) {
    this.setData({ location: e.detail.value })
  },

  chooseImage() {
    wx.chooseImage({
      count: 3,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => this.setData({ images: res.tempFilePaths }),
      fail: () => wx.showToast({ title: '未选择图片', icon: 'none' })
    })
  },

  submitIssue() {
    const issueTitle = this.data.issueTitle.trim()
    const issueDesc = this.data.issueDesc.trim()
    const location = this.data.location.trim()
    const { selectedCategory, images } = this.data
    if (!issueTitle || !issueDesc || !location) {
      wx.showToast({ title: '请完整填写信息', icon: 'none' })
      return
    }

    this.setData({ submitting: true })
    const issue = {
      id: Date.now(),
      title: issueTitle,
      description: issueDesc,
      category: selectedCategory,
      location,
      images,
      status: '待处理',
      createdAt: new Date().toLocaleString()
    }

    const issues = [issue, ...((app.globalData.issues || []))]
    app.saveIssues(issues)
    this.setData({
      submitting: false,
      issueTitle: '',
      issueDesc: '',
      location: '',
      images: [],
      issues
    })

    wx.showToast({ title: '已提交', icon: 'success' })
  },

  goReport() {
    wx.navigateTo({ url: '/pages/report/report' })
  },

  goAdmin() {
    wx.navigateTo({ url: '/pages/admin/admin' })
  }
})
