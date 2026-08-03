const getAppInstance = () => getApp()

function buildMockAnalysis(issues = []) {
  const total = issues.length
  const categories = issues.reduce((acc, item) => {
    const key = item.category || '未分类'
    acc[key] = (acc[key] || 0) + 1
    return acc
  }, {})

  const topCategory = Object.entries(categories).sort((a, b) => b[1] - a[1])[0]?.[0] || '待分析'

  return {
    summary: `当前共收到 ${total} 条居民反馈，热点问题集中在 ${topCategory}。建议优先处理高频问题并建立闭环跟踪。`,
    chartData: Object.entries(categories).map(([name, value]) => ({ name, value })),
    tableData: issues.slice(0, 5).map((item, index) => ({
      id: index + 1,
      title: item.title,
      category: item.category,
      status: item.status
    })),
    todoList: issues.slice(0, 5).map((item, index) => ({
      id: `todo-${index + 1}`,
      title: `处理：${item.title}`,
      suggestion: `建议优先核实 ${item.category} 问题，并联系责任部门进行现场确认。`,
      priority: index === 0 ? '高' : '中'
    }))
  }
}

async function analyzeIssues(issues = []) {
  const app = getAppInstance()
  const baseUrl = app.globalData.deepseekBaseUrl
  const model = app.globalData.deepseekModel
  const apiKey = app.globalData.deepseekApiKey

  // 真实模型应由后端或云函数代理，客户端默认使用 mock 便于本地测试。
  if (apiKey && baseUrl && model) {
    try {
      const res = await wx.request({
        url: `${baseUrl}/chat/completions`,
        method: 'POST',
        header: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        data: {
          model,
          messages: [
            {
              role: 'system',
              content: '你是一个政务服务助手，请对居民问题进行归纳总结，并输出结构化 JSON。'
            },
            {
              role: 'user',
              content: JSON.stringify(issues)
            }
          ]
        }
      })
      const content = res.data?.choices?.[0]?.message?.content
      if (content) {
        try {
          return JSON.parse(content)
        } catch (error) {
          return buildMockAnalysis(issues)
        }
      }
      return buildMockAnalysis(issues)
    } catch (error) {
      return buildMockAnalysis(issues)
    }
  }

  return new Promise((resolve) => {
    setTimeout(() => resolve(buildMockAnalysis(issues)), 700)
  })
}

module.exports = {
  analyzeIssues,
  buildMockAnalysis
}
