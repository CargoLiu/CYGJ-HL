// pages/personal-info/personal-info.js
const app = getApp()

Page({
  data: { userInfo: {} },
  onLoad() {
    this.setData({ userInfo: app.globalData.userInfo || {} })
  }
})
