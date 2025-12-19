// pages/rights-detail/rights-detail.js
Page({
  data: {
  },

  onLoad(options) {
    // 页面加载
    wx.setNavigationBarTitle({
      title: '我的权益'
    })
  },

  // 联系客服
  contactService() {
    wx.showModal({
      title: '联系客服',
      content: '客服电话：400-888-6688\n工作时间：9:00-18:00\n\n微信客服：caoyuntong666',
      showCancel: false
    })
  }
})
