// pages/customer/customer.js
const app = getApp()

Page({
  data: {
    activeTab: 'leads',
    stats: {
      leads: 0,
      signed: 12,
      pending: 16
    },
    leadsList: [],
    signedList: [
      {
        id: 1,
        companyName: '上海XX物流有限公司',
        lastOrderDate: '2023-11-28',
        createDate: '2023-08-15',
        commissionRate: 15,
        validMonths: 18,
        orderCount: 5
      },
      {
        id: 2,
        companyName: '北京YY供应链管理公司',
        lastOrderDate: '2023-11-25',
        createDate: '2023-09-20',
        commissionRate: 12,
        validMonths: 20,
        orderCount: 3
      },
      {
        id: 3,
        companyName: '深圳ZZ贸易集团',
        lastOrderDate: '2023-11-20',
        createDate: '2023-10-05',
        commissionRate: 18,
        validMonths: 22,
        orderCount: 8
      }
    ],
    pendingList: [
      {
        id: 4,
        companyName: '广州AA运输有限公司',
        contact: '张经理',
        phone: '138****8888',
        submitTime: '2023/11/30 14:30:15',
        status: 'dealing',
        statusText: '未成交',
        failureReason: '客户对服务费用有异议，正在重新协商价格方案和服务条款，需要进一步沟通确认'
      },
      {
        id: 5,
        companyName: '杭州BB进出口公司',
        contact: '李总',
        phone: '139****9999',
        submitTime: '2023/11/28 16:45:22',
        status: 'pending',
        statusText: '未成交',
        failureReason: '暂无明确物流需求'
      }
    ]
  },

  onLoad() {
    console.log('====== 客户页面加载 ======')
    this.loadLeadsList()
  },

  onShow() {
    console.log('====== 客户页面显示 ======')
    // 每次显示时重新加载已提交线索
    this.loadLeadsList()
  },

  // 加载已提交线索
  loadLeadsList() {
    try {
      const leads = wx.getStorageSync('submittedLeads') || []
      console.log('加载已提交线索：', leads)
      this.setData({
        leadsList: leads,
        'stats.leads': leads.length
      })
    } catch (e) {
      console.error('加载线索失败：', e)
    }
  },

  // 加载数据
  loadData() {
    this.loadStats()
    this.loadSignedList()
    this.loadPendingList()
  },

  // 加载统计数据
  loadStats() {
    // 模拟数据
    const mockStats = {
      total: 28,
      signed: 12,
      pending: 16
    }
    this.setData({ stats: mockStats })
  },

  // 加载已成交列表
  loadSignedList() {
    // 模拟数据
    const mockList = [
      {
        id: 1,
        companyName: '上海XX物流有限公司',
        lastOrderDate: '2023-11-28',
        createDate: '2023-08-15',
        commissionRate: 15,
        validMonths: 18,
        orderCount: 5
      },
      {
        id: 2,
        companyName: '北京YY供应链管理公司',
        lastOrderDate: '2023-11-25',
        createDate: '2023-09-20',
        commissionRate: 12,
        validMonths: 20,
        orderCount: 3
      },
      {
        id: 3,
        companyName: '深圳ZZ贸易集团',
        lastOrderDate: '2023-11-20',
        createDate: '2023-10-05',
        commissionRate: 18,
        validMonths: 22,
        orderCount: 8
      }
    ]
    this.setData({ signedList: mockList })
  },

  // 加载未成交列表
  loadPendingList() {
    // 模拟数据
    const mockList = [
      {
        id: 4,
        companyName: '广州AA运输有限公司',
        contact: '张经理',
        phone: '138****8888',
        submitTime: '2023/11/30 14:30:15',
        status: 'dealing',
        statusText: '未成交',
        failureReason: '客户对服务费用有异议，正在重新协商价格方案和服务条款，需要进一步沟通确认'
      },
      {
        id: 5,
        companyName: '杭州BB进出口公司',
        contact: '李总',
        phone: '139****9999',
        submitTime: '2023/11/28 16:45:22',
        status: 'pending',
        statusText: '未成交',
        failureReason: '暂无明确物流需求'
      }
    ]
    this.setData({ pendingList: mockList })
  },

  // 跳转到录入线索页面
  goToAddLead() {
    wx.navigateTo({
      url: '/pages/add-lead/add-lead'
    })
  },

  // 切换Tab
  switchTab(e) {
    const tab = e.currentTarget.dataset.tab
    this.setData({ activeTab: tab })
  },

  // 跳转到线索详情
  goToLeadDetail(e) {
    const id = e.currentTarget.dataset.id
    const lead = this.data.leadsList.find(item => item.id === id)
    if (lead) {
      // 将线索数据通过页面参数传递
      wx.navigateTo({
        url: `/pages/lead-detail/lead-detail?data=${encodeURIComponent(JSON.stringify(lead))}`
      })
    }
  },

  // 跳转到编辑线索
  goToEditLead(e) {
    const id = e.currentTarget.dataset.id
    const lead = this.data.leadsList.find(item => item.id === id)
    if (lead) {
      // 将线索数据传递到编辑页面
      wx.navigateTo({
        url: `/pages/add-lead/add-lead?editData=${encodeURIComponent(JSON.stringify(lead))}`
      })
    }
  },

  // 跳转到客户详情
  goToDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/customer-detail/customer-detail?id=${id}`
    })
  },

  // 跳转到未成交客户详情
  goToPendingDetail(e) {
    const id = e.currentTarget.dataset.id
    const pending = this.data.pendingList.find(item => item.id === id)
    if (pending) {
      // 将未成交客户数据通过页面参数传递到线索详情页面
      // 构造未成交详情数据格式
      const leadData = {
        id: pending.id,
        customerName: pending.companyName,
        manager: pending.contact,
        phone: pending.phone,
        submitTime: pending.submitTime,
        status: pending.status,
        statusText: pending.statusText,
        remark: pending.failureReason || '暂无说明',
        // 标识这是未成交详情
        isPending: true,
        // 其他可能需要的字段设置默认值
        address: '待补充',
        role: '待补充',
        relationship: '待补充',
        logisticsType: '待补充'
      }
      wx.navigateTo({
        url: `/pages/lead-detail/lead-detail?data=${encodeURIComponent(JSON.stringify(leadData))}`
      })
    }
  },

  // 下拉刷新
  onPullDownRefresh() {
    this.loadLeadsList()
    this.loadData()
    setTimeout(() => {
      wx.stopPullDownRefresh()
    }, 1000)
  }
})
