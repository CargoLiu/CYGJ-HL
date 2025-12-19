// pages/withdraw-record/withdraw-record.js
const app = getApp()

Page({
  data: {
    activeTab: 0, // 0-收益提现, 1-提现记录
    withdrawType: 'commission', // 提现类型：commission-居间费, distributor-分销提成
    recordType: 'all', // 记录类型筛选：all-全部, commission, distributor
    statusFilter: 'all', // 提现状态筛选：all-全部, pending-审核中, approved-已打款
    
    // 各类型可提现金额
    commissionBalance: 0,
    distributorBalance: 0,
    currentBalance: 0,
    
    // 提现类型说明
    withdrawTypeName: '',
    withdrawTypeTitle: '',
    
    // 订单和记录
    allPaidOrders: [], // 所有已回款订单
    paidOrders: [], // 当前类型的已回款订单列表
    recordList: [], // 所有提现记录
    filteredRecordList: [], // 过滤后的提现记录
    totalAmount: 0 // 累计提现金额
  },

  onLoad() {
    this.loadPaidOrders()
    this.loadRecordList()
    this.updateWithdrawTypeInfo()
  },

  // Tab切换
  switchTab(e) {
    const tab = parseInt(e.currentTarget.dataset.tab)
    this.setData({
      activeTab: tab
    })
  },

  // 切换提现类型
  switchWithdrawType(e) {
    const type = e.currentTarget.dataset.type
    this.setData({
      withdrawType: type
    })
    this.filterOrdersByType()
    this.updateWithdrawTypeInfo()
  },

  // 切换记录类型筛选
  switchRecordType(e) {
    const type = e.currentTarget.dataset.type
    this.setData({
      recordType: type
    })
    this.filterRecordsByType()
  },

  // 切换提现状态筛选
  switchStatusFilter(e) {
    const status = e.currentTarget.dataset.status
    this.setData({
      statusFilter: status
    })
    this.filterRecordsByType()
  },

  // 根据类型过滤订单
  filterOrdersByType() {
    const { withdrawType, allPaidOrders } = this.data
    const filteredOrders = allPaidOrders.filter(order => order.type === withdrawType)
    const currentBalance = filteredOrders.reduce((sum, order) => sum + order.commission, 0)
    
    this.setData({
      paidOrders: filteredOrders,
      currentBalance: currentBalance
    })
  },

  // 根据类型和状态过滤提现记录
  filterRecordsByType() {
    const { recordType, statusFilter, recordList } = this.data
    let filteredRecordList = recordList
    
    // 按记录类型过滤
    if (recordType !== 'all') {
      filteredRecordList = filteredRecordList.filter(record => record.type === recordType)
    }
    
    // 按提现状态过滤
    if (statusFilter !== 'all') {
      filteredRecordList = filteredRecordList.filter(record => record.status === statusFilter)
    }
    
    this.setData({
      filteredRecordList: filteredRecordList
    })
  },

  // 更新提现类型信息
  updateWithdrawTypeInfo() {
    const { withdrawType } = this.data
    let typeName = ''
    let typeTitle = ''
    
    switch(withdrawType) {
      case 'commission':
        typeName = '居间费可提现项目'
        typeTitle = '已回款居间费订单'
        break
      case 'distributor':
        typeName = '分销提成可提现项目'
        typeTitle = '已结算分销提成'
        break
    }
    
    this.setData({
      withdrawTypeName: typeName,
      withdrawTypeTitle: typeTitle
    })
  },

  // 加载已回款订单
  loadPaidOrders() {
    // TODO: 调用后端API获取已回款但未提现的订单
    // 模拟数据 - 添加type字段区分类型
    const mockOrders = [
      {
        id: 1,
        type: 'commission',
        companyName: '上海XX国际贸易有限公司',
        orderNo: 'ORD202312100001',
        amount: 50000,
        commission: 5000,
        paidTime: '2023-12-08 15:30',
        invoiceImages: []
      },
      {
        id: 2,
        type: 'commission',
        companyName: '深圳YY供应链管理公司',
        orderNo: 'ORD202312090001',
        amount: 35000,
        commission: 3500,
        paidTime: '2023-12-05 10:20',
        invoiceImages: []
      },
      {
        id: 3,
        type: 'distributor',
        companyName: '分销商张三推荐',
        orderNo: 'ORD202312070001',
        amount: 28000,
        commission: 2800,
        paidTime: '2023-12-03 14:15',
        invoiceImages: []
      },
      {
        id: 4,
        type: 'distributor',
        companyName: '分销商李四推荐',
        orderNo: 'ORD202312060001',
        amount: 22000,
        commission: 2200,
        paidTime: '2023-12-02 09:30',
        invoiceImages: []
      }
    ]

    // 计算各类型可提现金额
    const commissionBalance = mockOrders
      .filter(o => o.type === 'commission')
      .reduce((sum, order) => sum + order.commission, 0)
    
    const distributorBalance = mockOrders
      .filter(o => o.type === 'distributor')
      .reduce((sum, order) => sum + order.commission, 0)

    this.setData({
      allPaidOrders: mockOrders,
      commissionBalance: commissionBalance,
      distributorBalance: distributorBalance
    })
    
    this.filterOrdersByType()
  },

  // 加载提现记录
  loadRecordList() {
    // TODO: 调用后端API获取用户的收益提现记录
    // 模拟数据 - 添加type和typeName字段
    const mockRecordList = [
      {
        id: 1,
        type: 'commission',
        typeName: '居间费',
        orderNo: 'ORD202311050001',
        amount: 6800,
        status: 'approved',
        statusText: '已打款',
        applyTime: '2023-11-05 14:32',
        auditTime: '2023-11-06 10:20',
        completeTime: '2023-11-06 15:45',
        remark: '',
        invoiceImages: ['/images/demo/invoice1.jpg', '/images/demo/invoice2.jpg']
      },
      {
        id: 2,
        type: 'commission',
        typeName: '居间费',
        orderNo: 'ORD202312010001',
        amount: 5200,
        status: 'pending',
        statusText: '审核中',
        applyTime: '2023-12-01 09:15',
        auditTime: '',
        completeTime: '',
        remark: '',
        invoiceImages: ['/images/demo/invoice3.jpg']
      },
      {
        id: 3,
        type: 'distributor',
        typeName: '分销提成',
        orderNo: 'ORD202310150001',
        amount: 3500,
        status: 'approved',
        statusText: '已打款',
        applyTime: '2023-10-15 16:20',
        auditTime: '2023-10-16 11:30',
        completeTime: '2023-10-16 14:00',
        remark: '',
        invoiceImages: ['/images/demo/invoice4.jpg']
      },
      {
        id: 5,
        type: 'distributor',
        typeName: '分销提成',
        orderNo: 'ORD202308150001',
        amount: 2000,
        status: 'rejected',
        statusText: '已驳回',
        applyTime: '2023-08-15 10:00',
        auditTime: '2023-08-16 09:00',
        completeTime: '',
        remark: '银行账号信息不匹配，请更新后重新申请',
        invoiceImages: []
      }
    ]

    // 计算累计提现金额（仅已发放的）
    const totalAmount = mockRecordList
      .filter(item => item.status === 'approved')
      .reduce((sum, item) => sum + item.amount, 0)

    this.setData({
      recordList: mockRecordList,
      totalAmount: totalAmount
    })
    
    this.filterRecordsByType()
  },

  // 选择发票图片
  chooseInvoice(e) {
    const orderId = e.currentTarget.dataset.orderId
    const that = this
    
    wx.chooseImage({
      count: 3,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success(res) {
        const tempFilePaths = res.tempFilePaths
        // TODO: 上传图片到服务器，获取返回的URL
        
        // 更新订单的发票图片
        const orders = that.data.paidOrders
        const orderIndex = orders.findIndex(o => o.id === orderId)
        if (orderIndex !== -1) {
          if (!orders[orderIndex].invoiceImages) {
            orders[orderIndex].invoiceImages = []
          }
          orders[orderIndex].invoiceImages = orders[orderIndex].invoiceImages.concat(tempFilePaths)
          
          that.setData({
            paidOrders: orders
          })
        }
      }
    })
  },

  // 预览发票图片
  previewImage(e) {
    const url = e.currentTarget.dataset.url
    const orderId = e.currentTarget.dataset.orderId
    const order = this.data.paidOrders.find(o => o.id === orderId)
    
    if (order && order.invoiceImages) {
      wx.previewImage({
        current: url,
        urls: order.invoiceImages
      })
    }
  },

  // 删除发票图片
  deleteInvoice(e) {
    const orderId = e.currentTarget.dataset.orderId
    const index = e.currentTarget.dataset.index
    
    const orders = this.data.paidOrders
    const orderIndex = orders.findIndex(o => o.id === orderId)
    
    if (orderIndex !== -1 && orders[orderIndex].invoiceImages) {
      orders[orderIndex].invoiceImages.splice(index, 1)
      this.setData({
        paidOrders: orders
      })
    }
  },

  // 检查收款账号是否已维护
  checkBankAccount() {
    const bankInfo = wx.getStorageSync('bankAccountInfo')
    if (!bankInfo || !bankInfo.accountName || !bankInfo.cardNumber || !bankInfo.bankName || !bankInfo.branchName) {
      return false
    }
    return true
  },

  // 提交提现申请
  submitWithdraw(e) {
    const order = e.currentTarget.dataset.order
    
    // 检查收款账号是否已维护
    if (!this.checkBankAccount()) {
      wx.showModal({
        title: '提示',
        content: '您尚未维护收款账号，请先完善收款账号信息后再申请提现',
        confirmText: '去维护',
        cancelText: '取消',
        success: (res) => {
          if (res.confirm) {
            wx.navigateTo({
              url: '/pages/bank-account/bank-account'
            })
          }
        }
      })
      return
    }
    
    // 只有居间费需要上传发票，分销提成不需要
    if (order.type === 'commission' && (!order.invoiceImages || order.invoiceImages.length === 0)) {
      wx.showToast({
        title: '请先上传发票',
        icon: 'none'
      })
      return
    }

    const typeNameMap = {
      'commission': '居间费',
      'distributor': '分销提成'
    }
    const typeName = typeNameMap[order.type] || '收益'

    wx.showModal({
      title: '确认提现',
      content: `确定申请提现${typeName} ¥${order.commission} 吗？`,
      success: (res) => {
        if (res.confirm) {
          // TODO: 调用后端API提交提现申请
          wx.showLoading({
            title: '提交中...'
          })
          
          setTimeout(() => {
            wx.hideLoading()
            wx.showToast({
              title: '提交成功',
              icon: 'success'
            })
            
            // 从所有订单列表中移除该订单
            const allOrders = this.data.allPaidOrders.filter(o => o.id !== order.id)
            const currentOrders = this.data.paidOrders.filter(o => o.id !== order.id)
            
            // 添加到提现记录
            const typeNameMap = {
              'commission': '居间费',
              'distributor': '分销提成'
            }
            
            const newRecord = {
              id: Date.now(),
              type: order.type,
              typeName: typeNameMap[order.type],
              orderNo: order.orderNo,
              amount: order.commission,
              status: 'pending',
              statusText: '审核中',
              applyTime: new Date().toLocaleString('zh-CN', {hour12: false}).replace(/\//g, '-'),
              auditTime: '',
              completeTime: '',
              remark: '',
              invoiceImages: order.invoiceImages
            }
            
            const recordList = [newRecord, ...this.data.recordList]
            
            // 重新计算各类型可提现金额
            const commissionBalance = allOrders
              .filter(o => o.type === 'commission')
              .reduce((sum, o) => sum + o.commission, 0)
            
            const distributorBalance = allOrders
              .filter(o => o.type === 'distributor')
              .reduce((sum, o) => sum + o.commission, 0)
            
            const currentBalance = currentOrders.reduce((sum, o) => sum + o.commission, 0)
            
            this.setData({
              allPaidOrders: allOrders,
              paidOrders: currentOrders,
              recordList: recordList,
              commissionBalance: commissionBalance,
              distributorBalance: distributorBalance,
              currentBalance: currentBalance,
              activeTab: 1 // 切换到提现记录tab
            })
            
            this.filterRecordsByType()
          }, 1500)
        }
      }
    })
  },

  // 预览记录中的发票图片
  previewRecordImage(e) {
    const url = e.currentTarget.dataset.url
    const images = e.currentTarget.dataset.images
    
    wx.previewImage({
      current: url,
      urls: images
    })
  },

  // 下拉刷新
  onPullDownRefresh() {
    this.loadPaidOrders()
    this.loadRecordList()
    wx.stopPullDownRefresh()
  }
})
