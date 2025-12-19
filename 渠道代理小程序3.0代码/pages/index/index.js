// pages/index/index.js - 漕运通首页
const app = getApp()

Page({
  data: {
    // 用户信息
    userInfo: {
      name: '王小二',
      phone: '18521948440',
      avatar: '/images/touxiang.png',
      joinTime: '2024-01-01',
      superior: '张经理',
      level: '普通代理',
      commission: '93400',
      customers: 15,
      distributors: 12
    },
    // 是否有未读消息
    hasUnreadMessages: true,
    // 最新资讯列表
    newsList: [
      {
        id: 1,
        image: '/images/gonggao-1.jpg'
      },
      {
        id: 2,
        image: '/images/gonggao-2.jpg'
      },
      {
        id: 3,
        image: '/images/gonggao-3.jpg'
      }
    ]
  },

  onLoad(options) {
    // 获取邀请码
    if (options.inviteCode) {
      app.globalData.inviteCode = options.inviteCode
      wx.setStorageSync('inviteCode', options.inviteCode)
    }
    
    // 加载用户信息
    this.loadUserInfo()
  },

  onShow() {
    // 刷新用户信息
    this.loadUserInfo()
  },
  
  // 加载用户信息
  loadUserInfo() {
    const globalUserInfo = app.globalData.userInfo
    
    if (globalUserInfo) {
      this.setData({
        userInfo: {
          name: globalUserInfo.name || globalUserInfo.nickname || '王小二',
          phone: globalUserInfo.phone || '18521948440',
          avatar: globalUserInfo.avatar || '/images/touxiang.png',
          joinTime: globalUserInfo.joinTime || '2024-01-01',
          superior: globalUserInfo.superior || '张经理',
          level: globalUserInfo.level || '普通代理',
          commission: globalUserInfo.commission || '93400',
          customers: globalUserInfo.customers || 15,
          distributors: globalUserInfo.distributors || 12
        }
      })
    }
  },

  // 跳转到加盟页面
  goToJoin() {
    wx.navigateTo({
      url: '/pages/join/join'
    })
  },

  // 跳转到录入客户线索
  goToAddLead() {
    wx.navigateTo({
      url: '/pages/add-lead/add-lead'
    })
  },

  // 跳转到分销商准入
  goToDistributorAdmission() {
    wx.navigateTo({
      url: '/pages/distributor-apply/distributor-apply'
    })
  },

  // 跳转到分销模式（修改为跳转到我的权益）
  goToDistributionMode() {
    wx.navigateTo({
      url: '/pages/rights-detail/rights-detail'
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
  },

  // 跳转到统计分析
  goToStatistics() {
    wx.navigateTo({
      url: '/pages/statistics/statistics'
    })
  },

  // 跳转到消息通知
  goToMessages() {
    // 清除未读消息标记
    this.setData({
      hasUnreadMessages: false
    })
    
    wx.navigateTo({
      url: '/pages/messages/messages',
      fail: (err) => {
        console.error('跳转失败:', err)
        wx.showToast({
          title: '消息功能开发中',
          icon: 'none'
        })
      }
    })
  },

  // 联系客服
  contactCustomerService() {
    wx.showActionSheet({
      itemList: ['拨打客服电话', '复制企业微信'],
      success: (res) => {
        if (res.tapIndex === 0) {
          // 拨打电话
          wx.makePhoneCall({
            phoneNumber: '400-888-6688',
            success: () => {
              console.log('拨打客服电话成功')
            },
            fail: (err) => {
              console.error('拨打电话失败:', err)
              wx.showToast({
                title: '拨打失败',
                icon: 'none'
              })
            }
          })
        } else if (res.tapIndex === 1) {
          // 复制企业微信
          wx.setClipboardData({
            data: 'caobang-kefu',
            success: () => {
              wx.showToast({
                title: '企业微信号已复制',
                icon: 'success'
              })
            }
          })
        }
      }
    })
  },

  // 跳转到资讯详情
  goToNewsDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/news-detail/news-detail?id=${id}`
    })
  },

  // 分享给好友
  onShareAppMessage() {
    const inviteCode = app.globalData.userInfo?.inviteCode || ''
    return {
      title: '漕运通 - 专业的渠道推广平台',
      path: `/pages/index/index?inviteCode=${inviteCode}`,
      imageUrl: '/images/share.jpg'
    }
  }
})
