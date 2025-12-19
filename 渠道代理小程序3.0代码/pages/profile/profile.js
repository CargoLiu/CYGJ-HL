// pages/profile/profile.js - 我的页面
const app = getApp()

Page({
  data: {
    userInfo: {
      name: '用户昵称',
      phone: '18521948440',
      avatar: '/images/avatar/default.png'
    }
  },

  onLoad(options) {
    this.loadUserInfo()
  },

  onShow() {
    this.loadUserInfo()
  },

  // 加载用户信息
  loadUserInfo() {
    const globalUserInfo = app.globalData.userInfo
    
    if (globalUserInfo) {
      this.setData({
        userInfo: {
          name: globalUserInfo.name || globalUserInfo.nickname || '用户昵称',
          phone: globalUserInfo.phone || '18521948440',
          avatar: globalUserInfo.avatar || '/images/avatar/default.png'
        }
      })
    }
  },

  // 跳转到我的分销
  goToPromotion() {
    wx.navigateTo({
      url: '/pages/promotion/promotion'
    })
  },

  // 跳转到我的奖金
  goToBonus() {
    wx.navigateTo({
      url: '/pages/bonus/bonus'
    })
  },

  // 跳转到设置
  goToSettings() {
    wx.navigateTo({
      url: '/pages/settings/settings'
    })
  }
})
