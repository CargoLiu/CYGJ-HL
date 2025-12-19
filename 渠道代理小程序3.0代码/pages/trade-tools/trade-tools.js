// pages/trade-tools/trade-tools.js
Page({
  data: {},

  // 汇率查询
  goToExchangeRate() {
    wx.navigateTo({ url: '/pages/exchange-rate/exchange-rate' })
  },

  // 海关编码查询
  goToHSCode() {
    wx.navigateTo({ url: '/pages/hs-code/hs-code' })
  },

  // 世界港口查询
  goToPort() {
    wx.navigateTo({ url: '/pages/port-query/port-query' })
  },

  // 世界机场查询
  goToAirport() {
    wx.navigateTo({ url: '/pages/airport-query/airport-query' })
  },

  // 箱型查询
  goToContainer() {
    wx.navigateTo({ url: '/pages/container-query/container-query' })
  }
})
