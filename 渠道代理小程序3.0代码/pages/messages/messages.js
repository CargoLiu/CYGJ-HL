// pages/messages/messages.js
const app = getApp()

Page({
  data: {
    messages: []
  },

  onLoad() {
    this.loadMessages()
  },

  onShow() {
    // 每次显示页面时刷新消息
    this.loadMessages()
  },

  // 加载消息列表
  loadMessages() {
    // 模拟消息数据，实际应该从后端API获取
    const mockMessages = [
      {
        id: 1,
        type: 'sales_assigned',
        title: '客户已分配销售',
        description: '您提交的客户"上海XX贸易公司"准入已完成，已分配给销售人员张经理跟进。',
        time: '2小时前',
        icon: '/images/icons/xiansuo.png',
        isRead: false,
        customerId: '1001',
        salesName: '张经理',
        customerName: '上海XX贸易公司'
      },
      {
        id: 2,
        type: 'cooperation_success',
        title: '客户成交通知',
        description: '恭喜！您推荐的客户"深圳YY进出口公司"已成功签约合作。',
        time: '5小时前',
        icon: '/images/icons/gou.png',
        isRead: false,
        customerId: '1002',
        customerName: '深圳YY进出口公司',
        commission: 5000
      },
      {
        id: 3,
        type: 'cooperation_failed',
        title: '客户未成交通知',
        description: '很遗憾，您推荐的客户"北京ZZ科技公司"未能达成合作。',
        reason: '客户预算不足，暂时无法承担物流费用，已建议客户3个月后再次联系。',
        time: '1天前',
        icon: '/images/icons/wenti.png',
        isRead: true,
        customerId: '1003',
        customerName: '北京ZZ科技公司'
      },
      {
        id: 4,
        type: 'order_shipping',
        title: '订单运输中',
        description: '客户"上海XX贸易公司"的订单已发货，正在运输途中。订单号：CB202412001',
        time: '2天前',
        icon: '/images/icons/gongju.png',
        isRead: true,
        orderId: 'CB202412001',
        customerName: '上海XX贸易公司'
      },
      {
        id: 5,
        type: 'order_completed',
        title: '订单已完成',
        description: '客户"广州AA物流公司"的订单已完成配送。订单号：CB202411028，佣金￥3000元已结算。',
        time: '3天前',
        icon: '/images/icons/qiandai.png',
        isRead: true,
        orderId: 'CB202411028',
        customerName: '广州AA物流公司',
        commission: 3000
      },
      {
        id: 6,
        type: 'distributor_approved',
        title: '分销商审核通过',
        description: '您推荐的分销商"李明"已通过审核，正式成为您的下级分销商。',
        time: '5天前',
        icon: '/images/icons/fenxiaoluru.png',
        isRead: true,
        distributorId: 'D001',
        distributorName: '李明'
      }
    ]

    // 从本地存储获取消息（实际项目中应该从服务器获取）
    const storedMessages = wx.getStorageSync('messages') || mockMessages
    
    this.setData({
      messages: storedMessages
    })

    // 更新首页的未读消息状态
    this.updateUnreadStatus()
  },

  // 更新未读消息状态
  updateUnreadStatus() {
    const hasUnread = this.data.messages.some(msg => !msg.isRead)
    
    // 可以通过事件通知首页更新未读状态
    const pages = getCurrentPages()
    if (pages.length > 1) {
      const prevPage = pages[pages.length - 2]
      if (prevPage.route === 'pages/index/index') {
        prevPage.setData({
          hasUnreadMessages: hasUnread
        })
      }
    }
  },

  // 点击消息
  onMessageTap(e) {
    const id = e.currentTarget.dataset.id
    const messages = this.data.messages
    const messageIndex = messages.findIndex(msg => msg.id === id)
    
    if (messageIndex === -1) return

    const message = messages[messageIndex]
    
    // 标记为已读
    if (!message.isRead) {
      message.isRead = true
      this.setData({
        messages: messages
      })
      
      // 保存到本地存储
      wx.setStorageSync('messages', messages)
      this.updateUnreadStatus()
    }

    // 根据消息类型跳转到不同页面
    this.navigateByMessageType(message)
  },

  // 根据消息类型跳转
  navigateByMessageType(message) {
    switch (message.type) {
      case 'sales_assigned':
      case 'cooperation_success':
      case 'cooperation_failed':
        // 跳转到客户详情页
        if (message.customerId) {
          wx.navigateTo({
            url: `/pages/customer-detail/customer-detail?id=${message.customerId}`,
            fail: () => {
              wx.showToast({
                title: '页面跳转失败',
                icon: 'none'
              })
            }
          })
        }
        break
      
      case 'order_shipping':
      case 'order_completed':
        // 跳转到订单详情页（如果有）
        wx.showToast({
          title: `订单号：${message.orderId}`,
          icon: 'none',
          duration: 2000
        })
        break
      
      case 'distributor_approved':
        // 跳转到团队页面
        wx.switchTab({
          url: '/pages/team/team',
          fail: () => {
            wx.navigateTo({
              url: '/pages/team/team',
              fail: () => {
                wx.showToast({
                  title: '页面跳转失败',
                  icon: 'none'
                })
              }
            })
          }
        })
        break
      
      default:
        wx.showToast({
          title: '查看详情',
          icon: 'none'
        })
    }
  },

  // 全部标记已读
  markAllAsRead() {
    wx.showModal({
      title: '确认操作',
      content: '确定要将所有消息标记为已读吗？',
      success: (res) => {
        if (res.confirm) {
          const messages = this.data.messages.map(msg => ({
            ...msg,
            isRead: true
          }))
          
          this.setData({
            messages: messages
          })
          
          // 保存到本地存储
          wx.setStorageSync('messages', messages)
          this.updateUnreadStatus()
          
          wx.showToast({
            title: '已全部标记为已读',
            icon: 'success'
          })
        }
      }
    })
  },

  // 清空全部消息
  clearAllMessages() {
    wx.showModal({
      title: '确认操作',
      content: '确定要清空所有消息吗？此操作不可恢复。',
      confirmColor: '#ff4444',
      success: (res) => {
        if (res.confirm) {
          this.setData({
            messages: []
          })
          
          // 清空本地存储
          wx.removeStorageSync('messages')
          this.updateUnreadStatus()
          
          wx.showToast({
            title: '已清空所有消息',
            icon: 'success'
          })
        }
      }
    })
  }
})
