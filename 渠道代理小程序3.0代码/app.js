// app.js
App({
  globalData: {
    userInfo: null,
    token: '',
    apiUrl: 'https://your-api-domain.com/api', // 请替换为实际的API地址
    userRole: '', // 用户角色：agent(渠道代理人) / promoter(推广员)
    inviteCode: '', // 邀请码
    queryType: null // 用于tabBar页面间传递查询类型参数
  },

  onLaunch() {
    // 获取本地存储的token
    const token = wx.getStorageSync('token')
    if (token) {
      this.globalData.token = token
    }

    // 获取用户信息
    const userInfo = wx.getStorageSync('userInfo')
    if (userInfo) {
      this.globalData.userInfo = userInfo
      this.globalData.userRole = userInfo.role || ''
    }

    // 获取邀请码
    const inviteCode = wx.getStorageSync('inviteCode')
    if (inviteCode) {
      this.globalData.inviteCode = inviteCode
    }

    // 检查登录状态
    this.checkLoginStatus()
  },

  // 检查登录状态
  checkLoginStatus() {
    if (!this.globalData.token) {
      return false
    }
    return true
  },

  // 用户登录（微信手机号快捷登录）
  login(phoneNumber, inviteCode = '') {
    return new Promise((resolve, reject) => {
      wx.request({
        url: `${this.globalData.apiUrl}/user/login`,
        method: 'POST',
        data: { 
          phoneNumber,
          inviteCode // 推广员注册时需要邀请码
        },
        success: (res) => {
          if (res.data.code === 200) {
            this.globalData.token = res.data.data.token
            this.globalData.userInfo = res.data.data.userInfo
            this.globalData.userRole = res.data.data.userInfo.role
            wx.setStorageSync('token', res.data.data.token)
            wx.setStorageSync('userInfo', res.data.data.userInfo)
            resolve(res.data)
          } else {
            reject(res.data)
          }
        },
        fail: reject
      })
    })
  },

  // 获取用户信息
  getUserInfo() {
    return new Promise((resolve, reject) => {
      wx.request({
        url: `${this.globalData.apiUrl}/user/info`,
        method: 'GET',
        header: {
          'Authorization': `Bearer ${this.globalData.token}`
        },
        success: (res) => {
          if (res.data.code === 200) {
            this.globalData.userInfo = res.data.data
            this.globalData.userRole = res.data.data.role
            wx.setStorageSync('userInfo', res.data.data)
            resolve(res.data)
          } else {
            reject(res.data)
          }
        },
        fail: reject
      })
    })
  },

  // 判断是否为渠道代理人
  isAgent() {
    return this.globalData.userRole === 'agent'
  },

  // 判断是否为推广员
  isPromoter() {
    return this.globalData.userRole === 'promoter'
  }
})
