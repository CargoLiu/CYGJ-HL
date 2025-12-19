// pages/statistics/statistics.js
const app = getApp()

Page({
  data: {
    overviewData: {
      totalRevenue: 0,
      customerCount: 0,
      distributorCount: 0
    },
    customerRankList: [],
    distributorRankList: []
  },

  onLoad() {
    this.loadStatisticsData()
  },

  onShow() {
    this.loadStatisticsData()
  },

  loadStatisticsData() {
    // 模拟数据概览
    const overviewData = {
      totalRevenue: 156800,
      customerCount: 28,
      distributorCount: 5
    }

    // 模拟客户贡献排行数据
    const customerRankList = [
      { id: 1, companyName: '上海物流有限公司', contribution: 45600, percentage: 29.1 },
      { id: 2, companyName: '北京运输集团', contribution: 38200, percentage: 24.4 },
      { id: 3, companyName: '深圳国际贸易', contribution: 28900, percentage: 18.4 },
      { id: 4, companyName: '广州港务公司', contribution: 22100, percentage: 14.1 },
      { id: 5, companyName: '杭州电商物流', contribution: 18000, percentage: 11.5 }
    ]

    // 模拟分销商贡献排行数据
    const distributorRankList = [
      { id: 1, name: '李明', contribution: 58600, percentage: 37.4 },
      { id: 2, name: '王芳', contribution: 42300, percentage: 27.0 },
      { id: 3, name: '张伟', contribution: 28900, percentage: 18.4 },
      { id: 4, name: '刘敏', contribution: 15200, percentage: 9.7 },
      { id: 5, name: '陈华', contribution: 11800, percentage: 7.5 }
    ]

    this.setData({
      overviewData,
      customerRankList,
      distributorRankList
    })
  },

  onPullDownRefresh() {
    this.loadStatisticsData()
    wx.stopPullDownRefresh()
  }
})
