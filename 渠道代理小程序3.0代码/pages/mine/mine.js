// pages/mine/mine.js - 漕运通我的页面
const app = getApp()

Page({
  data: {
    isLogin: false,
    userInfo: {},
    showContactModal: false,
    // 权益信息
    rightsInfo: {
      rate: '12%',
      period: '3'
    },
    // 收益信息
    incomeInfo: {
      total: '0.00'
    },
    // 客户信息
    customerInfo: {
      count: 0
    },
    // 分销商信息
    distributorInfo: {
      count: 0
    }
  },

  onLoad() {
    this.checkLoginStatus()
  },

  onShow() {
    this.checkLoginStatus()
    this.loadOverviewData()
  },

  // 检查登录状态
  checkLoginStatus() {
    const isLogin = app.checkLoginStatus()
    const userInfo = app.globalData.userInfo || {}
    // 模拟数据
    if (isLogin && !userInfo.joinTime) {
      userInfo.name = userInfo.name || '漕邦合伙人'
      userInfo.joinTime = '2024-01-01'
      userInfo.role = userInfo.role || 'promoter'
      userInfo.superior = userInfo.superior || '张经理'
    }
    // 计算加入天数
    userInfo.joinDays = this.computeJoinDays(userInfo.joinTime)
    this.setData({
      isLogin: isLogin,
      userInfo: userInfo
    })
  },

  // 计算加入天数（按日期差，忽略时区时间部分）
  computeJoinDays(joinDateStr) {
    try {
      if (!joinDateStr) return 0
      const parts = joinDateStr.split('-').map(n => parseInt(n, 10))
      if (parts.length < 3 || parts.some(isNaN)) return 0
      const joinDate = new Date(parts[0], parts[1] - 1, parts[2])
      const now = new Date()
      const joinUTC = Date.UTC(joinDate.getFullYear(), joinDate.getMonth(), joinDate.getDate())
      const nowUTC = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())
      const diff = nowUTC - joinUTC
      return diff >= 0 ? Math.floor(diff / 86400000) : 0
    } catch (e) {
      return 0
    }
  },

  // 加载概览数据
  loadOverviewData() {
    // 模拟从API加载数据
    // 实际项目中应该调用：GET /api/overview-data
    const mockData = {
      rightsInfo: {
        rate: '12%',
        period: '3'
      },
      incomeInfo: {
        total: '15680.50'
      },
      customerInfo: {
        count: 28
      },
      distributorInfo: {
        count: 15
      }
    }

    this.setData({
      rightsInfo: mockData.rightsInfo,
      incomeInfo: mockData.incomeInfo,
      customerInfo: mockData.customerInfo,
      distributorInfo: mockData.distributorInfo
    })
  },

  // 登录（微信手机号快捷登录）
  login() {
    // 需要用户点击按钮后触发
  },

  // 获取手机号
  getPhoneNumber(e) {
    if (e.detail.errMsg === 'getPhoneNumber:ok') {
      // 这里应该调用后端接口验证手机号是否已在管理端创建
      // 目前全部默认为未创建，需要验证
      wx.login({
        success: (loginRes) => {
          // 模拟获取手机号
          const phone = '138****8888'
          
          // 验证手机号是否在管理端创建（目前默认全部未创建）
          const isPhoneRegistered = false // 默认未创建
          
          if (!isPhoneRegistered) {
            // 手机号未在管理端创建，显示提示
            wx.showModal({
              title: '🤝 温馨提示',
              content: '亲，请先加盟成为漕邦合伙人，管理员会为您开通账号，并联系您',
              confirmText: '跳过',
              cancelText: '我知道了',
              success: (res) => {
                if (res.confirm) {
                  // 点击"跳过"按钮，直接登录（用于测试）
                  this.mockLogin(phone)
                } else {
                  // 点击"我知道了"，不做任何操作
                  wx.showToast({
                    title: '请联系管理员开通账号',
                    icon: 'none',
                    duration: 2000
                  })
                }
              }
            })
          } else {
            // 手机号已创建，直接登录
            this.mockLogin(phone)
          }
        }
      })
    } else {
      wx.showToast({
        title: '登录取消',
        icon: 'none'
      })
    }
  },

  // 模拟登录（用于测试）
  mockLogin(phone) {
    const mockUserInfo = {
      id: '10001',
      name: '漕邦合伙人',
      nickname: '渠道商张三',
      avatar: '/images/touxiang.png',
      phone: phone,
      role: 'promoter', // agent 或 promoter
      inviteCode: 'CYT' + Math.random().toString(36).substr(2, 6).toUpperCase(),
      joinTime: '2024-01-01',
      superior: '张经理'
    }

    // 计算加入天数
    mockUserInfo.joinDays = this.computeJoinDays(mockUserInfo.joinTime)

    app.globalData.userInfo = mockUserInfo
    app.globalData.token = 'mock-token-' + Date.now()
    app.globalData.userRole = mockUserInfo.role
    
    wx.setStorageSync('userInfo', mockUserInfo)
    wx.setStorageSync('token', app.globalData.token)

    this.setData({
      isLogin: true,
      userInfo: mockUserInfo
    })

    wx.showToast({
      title: '登录成功',
      icon: 'success'
    })
  },

  // 跳转到个人信息
  goToPersonalInfo() {
    wx.navigateTo({
      url: '/pages/personal-info/personal-info'
    })
  },

  // 跳转到收款账号
  goToBankAccount() {
    wx.navigateTo({
      url: '/pages/bank-account/bank-account'
    })
  },

  // 跳转到收益提现记录
  goToWithdrawRecord() {
    wx.navigateTo({
      url: '/pages/withdraw-record/withdraw-record'
    })
  },

  // 跳转到统计分析
  goToStatistics() {
    wx.switchTab({
      url: '/pages/statistics/statistics'
    })
  },

  // 跳转到我的团队
  goToTeam() {
    wx.navigateTo({
      url: '/pages/team/team'
    })
  },

  // 跳转到我的收益
  goToCommissionDetail() {
    wx.navigateTo({
      url: '/pages/commission-detail/commission-detail'
    })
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

  // 跳转到设置页面
  goToSettings() {
    wx.navigateTo({
      url: '/pages/settings/settings'
    })
  },

  // 跳转到常见问题
  goToFAQ() {
    wx.navigateTo({
      url: '/pages/faq/faq'
    })
  },

  // 跳转到我要加盟
  goToJoin() {
    wx.navigateTo({
      url: '/pages/join/join'
    })
  },

  // 联系客服
  contactService() {
    this.setData({ showContactModal: true })
  },

  // 关闭联系客服弹窗
  closeContactModal() {
    this.setData({ showContactModal: false })
  },

  // 阻止弹窗内容区域点击关闭
  preventClose() {
    // 空函数，阻止事件冒泡
  },

  // 跳转到用户协议
  goToAgreement() {
    wx.navigateTo({
      url: '/pages/agreement/agreement'
    })
  },

  // 跳转到隐私政策
  goToPrivacy() {
    wx.navigateTo({
      url: '/pages/privacy/privacy'
    })
  },

  // 跳转到我的权益
  goToRights() {
    wx.navigateTo({
      url: '/pages/rights-detail/rights-detail'
    })
  },

  // 跳转到业务赋能（资料下载中心）
  goToEmpowerment() {
    wx.navigateTo({
      url: '/pages/download-center/download-center'
    })
  },

  // 跳转到收益查询
  goToIncomeQuery() {
    // 使用全局变量传递参数，因为query是tabBar页面
    app.globalData.queryType = 'income'
    wx.switchTab({
      url: '/pages/query/query'
    })
  },

  // 跳转到客户查询
  goToCustomerQuery() {
    // 使用全局变量传递参数，因为query是tabBar页面
    app.globalData.queryType = 'customer'
    wx.switchTab({
      url: '/pages/query/query'
    })
  },

  // 跳转到分销商查询
  goToDistributorQuery() {
    // 使用全局变量传递参数，因为query是tabBar页面
    app.globalData.queryType = 'distributor'
    wx.switchTab({
      url: '/pages/query/query'
    })
  },

  // 退出登录
  logout() {
    wx.showModal({
      title: '提示',
      content: '确认退出登录？',
      success: (res) => {
        if (res.confirm) {
          // 清除全局数据
          app.globalData.token = ''
          app.globalData.userInfo = null
          
          // 清除本地存储
          wx.removeStorageSync('token')
          wx.removeStorageSync('userInfo')
          wx.removeStorageSync('isLoggedIn')
          wx.removeStorageSync('phone')
          
          // 显示退出提示
          wx.showToast({
            title: '已退出登录',
            icon: 'success',
            duration: 1500
          })

          // 延迟跳转：先到onboarding，再打开login页面
          setTimeout(() => {
            // 先清空页面栈，跳转到onboarding
            wx.reLaunch({
              url: '/pages/onboarding/onboarding',
              success: () => {
                // 成功跳转后，在onboarding之上打开login页面
                setTimeout(() => {
                  wx.navigateTo({
                    url: '/pages/login/login'
                  })
                }, 100)
              }
            })
          }, 1500)
        }
      }
    })
  },

  // 分享
  onShareAppMessage() {
    const inviteCode = this.data.userInfo.inviteCode || ''
    return {
      title: '漕运通 - 专业的渠道推广平台',
      path: `/pages/index/index?inviteCode=${inviteCode}`,
      imageUrl: '/images/share.jpg'
    }
  }
})
