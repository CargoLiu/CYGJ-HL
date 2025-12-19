// pages/customer-detail/customer-detail.js
Page({
  data: {
    customer: {},
    orderList: []
  },

  onLoad(options) {
    const id = options.id
    this.setData({
      customer: {
        companyName: '上海XX物流有限公司',
        address: '上海市浦东新区陆家嘴金融贸易区',
        manager: '张总',
        role: '老板',
        phone: '021-88886666',
        orderCount: 5,
        totalProfit: 85000,
        totalIncome: 12750,
        createDate: '2023-08-15',
        lastOrderDate: '2023-11-28',
        commissionRate: 15,
        validMonths: 18
      },
      orderList: [
        { id: 1, orderId: 'ORD20231128001', orderTime: '2023-11-28', commission: 2500, status: 'paid', statusText: '已回款' },
        { id: 2, orderId: 'ORD20231020002', orderTime: '2023-10-20', commission: 3200, status: 'paid', statusText: '已回款' }
      ]
    })
  }
})
