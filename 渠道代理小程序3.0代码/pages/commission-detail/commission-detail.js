// pages/commission-detail/commission-detail.js
const app = getApp()

Page({
  data: {
    activeTab: 'detail',
    detailTab: 'order',
    currentMonth: {},
    lastMonth: {},
    detail: {},
    orderList: [],
    customerList: [],
    distributorList: []
  },

  onLoad() {
    this.loadData()
  },

  loadData() {
    // 模拟数据
    this.setData({
      currentMonth: {
        total: 8500.00,
        paid: 5200.00,
        pending: 3300.00
      },
      lastMonth: {
        total: 6800.00,
        statusText: '已核算',
        payDate: '2023-12-05',
        tip: '上月收益已核算完成，将于12月5日前发放至您的账户'
      },
      detail: {
        totalAmount: 8500.00,
        commission: 6000.00,
        distributorCommission: 1500.00,
        bonus: 1000.00
      },
      orderList: [
        {
          id: 1,
          orderId: 'ORD202311280001',
          customerName: '上海XX物流公司',
          orderTime: '2023-11-28',
          commission: 1500.00,
          paymentStatus: 'paid',
          paymentStatusText: '已回款'
        },
        {
          id: 2,
          orderId: 'ORD202311250002',
          customerName: '北京YY供应链',
          orderTime: '2023-11-25',
          commission: 2200.00,
          paymentStatus: 'pending',
          paymentStatusText: '待回款'
        }
      ],
      customerList: [
        {
          id: 1,
          customerName: '上海XX物流公司',
          orderCount: 3,
          totalCommission: 4500.00
        },
        {
          id: 2,
          customerName: '北京YY供应链',
          orderCount: 2,
          totalCommission: 3200.00
        }
      ],
      distributorList: [
        {
          id: 1,
          distributorName: '张三',
          orderCount: 2,
          totalCommission: 800.00
        },
        {
          id: 2,
          distributorName: '李四',
          orderCount: 3,
          totalCommission: 700.00
        }
      ]
    })
  },

  switchTab(e) {
    this.setData({ activeTab: e.currentTarget.dataset.tab })
  },

  switchDetailTab(e) {
    this.setData({ detailTab: e.currentTarget.dataset.tab })
  },

  viewCustomerOrders(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/customer-detail/customer-detail?id=${id}`
    })
  },

  viewDistributorOrders(e) {
    const id = e.currentTarget.dataset.id
    wx.showToast({
      title: '分销商详情功能开发中',
      icon: 'none'
    })
  }
})
