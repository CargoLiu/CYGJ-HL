// pages/promotion/promotion.js
const app = getApp()

Page({
  data: {
    promoterList: [],
    detailList: [],
    allDetailList: [], // 存储所有明细数据
    currentPage: 1,    // 当前页码
    pageSize: 3,       // 每页显示数量
    totalPages: 1,     // 总页数
    inviteCode: '',
    qrcodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=https://example.com/invite?code=CYT888',
    promotionStats: {
      totalPromoters: 0,
      totalCommission: 0,
      monthlyCommission: 0
    }
  },

  onLoad() {
    this.loadData()
  },

  loadData() {
    const inviteCode = app.globalData.userInfo?.inviteCode || 'CYT888'
    
    // 生成动态二维码URL，包含邀请码
    const qrcodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=https://example.com/invite?code=${inviteCode}`
    
    // 模拟更多推广明细数据（用于测试分页）
    const allDetailList = [
      { id: 1, orderId: 'ORD20231128001', customerName: '上海XX公司', distributorName: '李明', orderTime: '2023-11-28', commission: 500 },
      { id: 2, orderId: 'ORD20231125002', customerName: '北京YY公司', distributorName: '王芳', orderTime: '2023-11-25', commission: 650 },
      { id: 3, orderId: 'ORD20231122003', customerName: '深圳ZZ公司', distributorName: '李明', orderTime: '2023-11-22', commission: 320 },
      { id: 4, orderId: 'ORD20231120004', customerName: '广州AA公司', distributorName: '王芳', orderTime: '2023-11-20', commission: 450 },
      { id: 5, orderId: 'ORD20231118005', customerName: '成都BB公司', distributorName: '李明', orderTime: '2023-11-18', commission: 380 },
      { id: 6, orderId: 'ORD20231115006', customerName: '杭州CC公司', distributorName: '王芳', orderTime: '2023-11-15', commission: 520 },
      { id: 7, orderId: 'ORD20231112007', customerName: '南京DD公司', distributorName: '李明', orderTime: '2023-11-12', commission: 290 }
    ]
    
    const totalPages = Math.ceil(allDetailList.length / this.data.pageSize)
    
    this.setData({
      inviteCode,
      qrcodeUrl,
      allDetailList,
      totalPages,
      promotionStats: {
        totalPromoters: 2,
        totalCommission: 3110,
        monthlyCommission: 3110
      },
      promoterList: [
        { id: 1, nickname: '李明', avatar: '/images/avatar/avatar1.png', joinTime: '2023-10-15', monthlyAmount: 15000, myCommission: 2250 },
        { id: 2, nickname: '王芳', avatar: '/images/avatar/avatar2.png', joinTime: '2023-09-20', monthlyAmount: 12000, myCommission: 1800 }
      ]
    })
    
    // 加载第一页数据
    this.loadPageData()
  },

  // 加载当前页数据
  loadPageData() {
    const { allDetailList, currentPage, pageSize } = this.data
    const startIndex = (currentPage - 1) * pageSize
    const endIndex = startIndex + pageSize
    const detailList = allDetailList.slice(startIndex, endIndex)
    
    this.setData({
      detailList
    })
  },

  // 上一页
  prevPage() {
    if (this.data.currentPage > 1) {
      this.setData({
        currentPage: this.data.currentPage - 1
      })
      this.loadPageData()
    }
  },

  // 下一页
  nextPage() {
    if (this.data.currentPage < this.data.totalPages) {
      this.setData({
        currentPage: this.data.currentPage + 1
      })
      this.loadPageData()
    }
  },

  viewDetail(e) {
    wx.showToast({ title: '查看推广员详情', icon: 'none' })
  },

  onShareAppMessage() {
    return {
      title: '邀请您成为推广员',
      path: `/pages/index/index?inviteCode=${this.data.inviteCode}`
    }
  }
})
