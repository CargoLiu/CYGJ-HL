// pages/toolkit/toolkit.js - 工具包页面
Page({
  data: {
    
  },

  onLoad(options) {
    console.log('工具包页面加载')
  },

  // 跳转到分销模式
  goToDistributionMode() {
    wx.navigateTo({
      url: '/pages/info-detail/info-detail?type=distribution'
    })
  },

  // 跳转到关于漕邦
  goToAboutCaobang() {
    wx.navigateTo({
      url: '/pages/about/about'
    })
  },

  // 跳转到业务介绍
  goToBusinessIntro() {
    wx.navigateTo({
      url: '/pages/info-detail/info-detail?type=business'
    })
  },

  // 跳转到外贸工具
  goToTradeTools() {
    wx.navigateTo({
      url: '/pages/trade-tools/trade-tools'
    })
  }
})
