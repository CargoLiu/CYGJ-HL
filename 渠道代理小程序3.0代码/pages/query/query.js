// pages/query/query.js
const app = getApp()

Page({
  data: {
    // 分类导航
    categories: [
      { id: 'customer', name: '客户查询' },
      { id: 'order', name: '订单查询' },
      { id: 'income', name: '收益查询' },
      { id: 'distributor', name: '分销商查询' }
    ],
    currentCategory: 'customer',

    // 客户查询
    // 数据流向：首页"客户准入"提交 → 本地存储(submittedLeads) → 查询页面加载 → 待分配销售列表
    // 默认筛选状态：待分配销售（新提交的客户都是此状态）
    // 数据来源：
    //   1. 本地存储：从add-lead页面提交的新客户（状态：待分配销售）
    //   2. 示例数据：baseCustomerList（包含各种状态的示例客户）
    // TODO: caobangSales 和 caobangSalesPhone 字段需要通过API接口获取
    // 仅在状态为"销售跟进中"、"已促成合作"、"未达成合作"时显示
    // TODO: failReason 字段需要通过API接口获取
    // 仅在状态为"未达成合作"时显示
    customerKeyword: '',
    statusFilterText: '全部',
    statusFilterValue: 'all',
    timeFilterText: '全部',
    customerStats: {
      pending: 0,
      following: 0,
      cooperated: 0,
      failed: 0
    },
    baseCustomerList: [
      // 示例数据
      {
        id: 1,
        name: '上海某进出口公司',
        manager: '张经理',
        identity: '外贸企业负责人',
        phone: '13800138001',
        submitTime: '2024-12-10 14:30',
        status: '已促成合作',
        statusType: 'cooperated',
        statusValue: 'cooperated',
        caobangSales: '陈销售',
        caobangSalesPhone: '18900001001'
      },
      {
        id: 2,
        name: '深圳科技有限公司',
        manager: '李经理',
        identity: '国际物流从业者',
        phone: '13800138002',
        submitTime: '2024-12-09 10:20',
        status: '销售跟进中',
        statusType: 'following',
        statusValue: 'following',
        caobangSales: '林销售',
        caobangSalesPhone: '18900001002'
      },
      {
        id: 3,
        name: '北京贸易公司',
        manager: '赵总',
        identity: '外贸企业采购',
        phone: '13800138003',
        submitTime: '2024-12-08 16:45',
        status: '待分配销售',
        statusType: 'pending',
        statusValue: 'pending'
      },
      {
        id: 4,
        name: '广州物流公司',
        manager: '王经理',
        identity: '国际物流从业者',
        phone: '13800138004',
        submitTime: '2024-12-07 11:20',
        status: '未达成合作',
        statusType: 'failed',
        statusValue: 'failed',
        caobangSales: '周销售',
        caobangSalesPhone: '18900001003',
        failReason: '客户选择了其他物流供应商'
      },
      {
        id: 5,
        name: '杭州电商公司',
        manager: '刘经理',
        identity: '外贸企业负责人',
        phone: '13800138005',
        submitTime: '2024-12-06 09:15',
        status: '销售跟进中',
        statusType: 'following',
        statusValue: 'following',
        caobangSales: '吴销售',
        caobangSalesPhone: '18900001004'
      }
    ],
    allCustomerList: [], // 运行时合并baseCustomerList和本地数据
    customerList: [], // 过滤后的显示列表

    // 订单查询
    orderKeyword: '',
    orderStatusFilterText: '全部',
    orderStatusFilterValue: 'all',
    orderTimeFilterText: '全部',
    orderStats: {
      pending: 0,
      shipping: 0,
      completed: 0
    },
    allOrderList: [
      {
        id: 1,
        orderNo: 'CB202412110001',
        customerName: '深圳科技有限公司',
        transportMode: '海运',
        status: '运输中',
        statusType: 'shipping',
        statusValue: 'shipping',
        dealTime: '2024-12-11 09:00'
      },
      {
        id: 2,
        orderNo: 'CB202412100002',
        customerName: '上海某进出口公司',
        transportMode: '空运',
        status: '已完成',
        statusType: 'completed',
        statusValue: 'completed',
        dealTime: '2024-12-10 14:30',
        commission: '12,500.00'
      },
      {
        id: 3,
        orderNo: 'CB202412090003',
        customerName: '北京贸易公司',
        transportMode: '海运',
        status: '待发货',
        statusType: 'pending',
        statusValue: 'pending',
        dealTime: '2024-12-09 11:20'
      }
    ],
    orderList: [], // 过滤后的显示列表

    // 收益查询
    incomeSummary: {
      total: '128,560.00',
      pending: '32,400.00',
      settled: '96,160.00'
    },
    incomeCategoryFilterText: '全部',
    incomeCategoryFilterValue: 'all',
    incomeTimeFilterText: '近一个月',
    allIncomeList: [
      {
        id: 1,
        type: '居间费',
        category: 'commission',
        related: '上海某进出口公司',
        amount: '12,500.00',
        settlementStatus: '已提现',
        statusType: 'settled',
        settlementTime: '2024-12-05 10:00'
      },
      {
        id: 2,
        type: '分销商提成',
        category: 'distributor',
        related: '张经理推荐',
        amount: '8,300.00',
        settlementStatus: '待提现',
        statusType: 'pending',
        settlementTime: ''
      },
      {
        id: 3,
        type: '居间费',
        category: 'commission',
        related: '深圳科技有限公司',
        amount: '15,600.00',
        settlementStatus: '已提现',
        statusType: 'settled',
        settlementTime: '2024-11-28 15:30'
      }
    ],
    incomeList: [], // 过滤后的显示列表

    // 分销商查询
    distributorKeyword: '',
    distributorStatusFilterValue: 'all',
    distributorStats: {
      pending: 0,
      approved: 0,
      rejected: 0
    },
    allDistributorList: [
      {
        id: 1,
        name: '李经理',
        identity: '国际物流从业者',
        joinTime: '2024-10-15',
        customerCount: 12,
        commission: '45,800.00',
        status: '已审核',
        statusValue: 'approved',
        approvalDate: '2024-10-16'
      },
      {
        id: 2,
        name: '王总',
        identity: '外贸企业负责人',
        joinTime: '2024-09-20',
        customerCount: 8,
        commission: '32,500.00',
        status: '已审核',
        statusValue: 'approved',
        approvalDate: '2024-09-21'
      },
      {
        id: 3,
        name: '刘经理',
        identity: '商协会工作人员',
        joinTime: '2024-11-01',
        customerCount: 15,
        commission: '58,300.00',
        status: '已审核',
        statusValue: 'approved',
        approvalDate: '2024-11-02'
      },
      {
        id: 4,
        name: '张先生',
        identity: '物流行业从业者',
        joinTime: '2024-12-08',
        customerCount: 0,
        commission: '0.00',
        status: '待审核',
        statusValue: 'pending'
      },
      {
        id: 5,
        name: '陈女士',
        identity: '外贸企业负责人',
        joinTime: '2024-12-10',
        customerCount: 0,
        commission: '0.00',
        status: '待审核',
        statusValue: 'pending'
      },
      {
        id: 6,
        name: '赵先生',
        identity: '财税/货代中介',
        joinTime: '2024-12-05',
        customerCount: 0,
        commission: '0.00',
        status: '已驳回',
        statusValue: 'rejected',
        rejectTime: '2024-12-06 14:30',
        rejectReason: '提交的身份信息不完整，请补充相关资质证明',
        phone: '13800138006',
        gender: 'male',
        referrerName: '张经理',
        referrerPhone: '13800138000',
        relationship: '朋友',
        experience: '3年货代经验'
      }
    ],
    distributorList: []
  },

  onLoad(options) {
    console.log('查询中心页面加载')
    
    // 如果有type参数，设置对应的分类
    if (options.type) {
      this.setData({
        currentCategory: options.type
      })
    }
    
    // 加载本地存储的客户准入数据
    this.loadSubmittedLeads()
    // 初始化显示所有客户
    this.filterCustomerList()
    // 初始化订单列表
    this.filterOrderList()
    // 初始化收益列表
    this.filterIncomeList()
    // 初始化分销商列表
    this.filterDistributorList()
  },

  onShow() {
    // 检查是否有全局传递的查询类型
    if (app.globalData.queryType) {
      this.setData({
        currentCategory: app.globalData.queryType
      })
      // 清除全局变量
      app.globalData.queryType = null
    }
    
    // 每次页面显示时重新加载数据（确保能获取到新提交的数据）
    this.loadSubmittedLeads()
    this.filterCustomerList()
    this.updateCustomerStats()
  },

  // 加载本地存储的客户准入数据
  loadSubmittedLeads() {
    try {
      const submittedLeads = wx.getStorageSync('submittedLeads') || []
      
      // 将本地存储的数据转换为查询列表格式
      const newCustomers = submittedLeads.map(lead => ({
        id: lead.id,
        name: lead.customerName,
        manager: lead.manager,
        identity: lead.role,
        phone: lead.phone,
        submitTime: lead.submitTime,
        status: '待分配销售',
        statusType: 'pending',
        statusValue: 'pending'
        // 待分配销售状态下没有caobangSales和failReason
      }))

      // 合并本地数据和示例数据（本地数据在前）
      const updatedList = [...newCustomers, ...this.data.baseCustomerList]
      
      this.setData({
        allCustomerList: updatedList
      })
      
      // 更新统计数据
      this.updateCustomerStats()
      
      console.log('已加载客户准入数据，共', submittedLeads.length, '条新提交，总计', updatedList.length, '条')
    } catch (e) {
      console.error('加载客户准入数据失败：', e)
    }
  },

  // 更新客户统计数据
  updateCustomerStats() {
    const stats = {
      pending: 0,
      following: 0,
      cooperated: 0,
      failed: 0
    }

    this.data.allCustomerList.forEach(customer => {
      if (customer.statusValue === 'pending') {
        stats.pending++
      } else if (customer.statusValue === 'following') {
        stats.following++
      } else if (customer.statusValue === 'cooperated') {
        stats.cooperated++
      } else if (customer.statusValue === 'failed') {
        stats.failed++
      }
    })

    this.setData({
      customerStats: stats
    })
  },

  // 切换分类
  switchCategory(e) {
    const id = e.currentTarget.dataset.id
    this.setData({
      currentCategory: id
    })
  },

  // 客户搜索
  onCustomerSearch(e) {
    const keyword = e.detail.value
    this.setData({
      customerKeyword: keyword
    }, () => {
      this.filterCustomerList()
    })
  },

  // 点击统计卡片筛选客户状态
  filterByStatus(e) {
    const status = e.currentTarget.dataset.status
    const statusTextMap = {
      'pending': '待分配销售',
      'following': '销售跟进中',
      'cooperated': '已促成合作',
      'failed': '未达成合作'
    }
    
    // 如果点击的是当前已选中的状态，则取消筛选（显示全部）
    if (this.data.statusFilterValue === status) {
      this.setData({
        statusFilterValue: 'all',
        statusFilterText: '全部'
      }, () => {
        this.filterCustomerList()
      })
    } else {
      this.setData({
        statusFilterValue: status,
        statusFilterText: statusTextMap[status]
      }, () => {
        this.filterCustomerList()
      })
    }
  },

  // 显示状态筛选
  showStatusFilter() {
    const items = ['全部', '待分配销售', '销售跟进中', '已促成合作', '未达成合作']
    const statusValues = ['all', 'pending', 'following', 'cooperated', 'failed']
    
    wx.showActionSheet({
      itemList: items,
      success: (res) => {
        this.setData({
          statusFilterText: items[res.tapIndex],
          statusFilterValue: statusValues[res.tapIndex]
        }, () => {
          this.filterCustomerList()
        })
      }
    })
  },

  // 过滤客户列表
  filterCustomerList() {
    let filteredList = this.data.allCustomerList

    // 根据状态筛选
    if (this.data.statusFilterValue !== 'all') {
      filteredList = filteredList.filter(item => 
        item.statusValue === this.data.statusFilterValue
      )
    }

    // 根据关键词搜索（支持客户名称和客户联系人）
    if (this.data.customerKeyword) {
      const keyword = this.data.customerKeyword.toLowerCase()
      filteredList = filteredList.filter(item => 
        item.name.toLowerCase().includes(keyword) || 
        (item.manager && item.manager.toLowerCase().includes(keyword))
      )
    }

    this.setData({
      customerList: filteredList
    })
  },

  // 显示时间筛选
  showTimeFilter() {
    const items = ['全部', '近7天', '近30天', '近3个月']
    wx.showActionSheet({
      itemList: items,
      success: (res) => {
        this.setData({
          timeFilterText: items[res.tapIndex]
        })
        // TODO: 根据筛选条件重新加载列表
      }
    })
  },

  // 查看客户详情
  viewCustomerDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/lead-detail/lead-detail?id=${id}`
    })
  },

  // 重新编辑客户（待分配销售状态）
  editCustomer(e) {
    const id = e.currentTarget.dataset.id
    // 跳转到客户准入申请页面，携带客户ID和编辑标识
    // TODO: 实际项目中，add-lead页面需要根据ID从API获取完整的客户数据进行回填
    // 包括：客户名称、地址、客户联系人、角色、电话、物流需求、业务类型、备注等字段
    wx.navigateTo({
      url: `/pages/add-lead/add-lead?id=${id}&isEdit=true`
    })
  },

  // 订单搜索
  onOrderSearch(e) {
    const keyword = e.detail.value
    this.setData({
      orderKeyword: keyword
    }, () => {
      this.filterOrderList()
    })
  },

  // 点击统计卡片筛选订单状态
  filterByOrderStatus(e) {
    const status = e.currentTarget.dataset.status
    const statusTextMap = {
      'pending': '待发货',
      'shipping': '运输中',
      'completed': '已完成'
    }
    
    // 如果点击的是当前已选中的状态，则取消筛选（显示全部）
    if (this.data.orderStatusFilterValue === status) {
      this.setData({
        orderStatusFilterValue: 'all',
        orderStatusFilterText: '全部'
      }, () => {
        this.filterOrderList()
      })
    } else {
      this.setData({
        orderStatusFilterValue: status,
        orderStatusFilterText: statusTextMap[status]
      }, () => {
        this.filterOrderList()
      })
    }
  },

  // 显示订单状态筛选
  showOrderStatusFilter() {
    const items = ['全部', '待发货', '运输中', '已完成']
    const statusValues = ['all', 'pending', 'shipping', 'completed']
    
    wx.showActionSheet({
      itemList: items,
      success: (res) => {
        this.setData({
          orderStatusFilterText: items[res.tapIndex],
          orderStatusFilterValue: statusValues[res.tapIndex]
        }, () => {
          this.filterOrderList()
        })
      }
    })
  },

  // 显示订单时间筛选
  showOrderTimeFilter() {
    const items = ['全部', '近7天', '近30天', '近3个月']
    wx.showActionSheet({
      itemList: items,
      success: (res) => {
        this.setData({
          orderTimeFilterText: items[res.tapIndex]
        }, () => {
          this.filterOrderList()
        })
      }
    })
  },

  // 过滤订单列表
  filterOrderList() {
    let filteredList = this.data.allOrderList

    // 根据状态筛选
    if (this.data.orderStatusFilterValue !== 'all') {
      filteredList = filteredList.filter(item => 
        item.statusValue === this.data.orderStatusFilterValue
      )
    }

    // 根据关键词搜索（订单编号或客户名称）
    if (this.data.orderKeyword) {
      const keyword = this.data.orderKeyword.toLowerCase()
      filteredList = filteredList.filter(item => 
        item.orderNo.toLowerCase().includes(keyword) ||
        (item.customerName && item.customerName.toLowerCase().includes(keyword))
      )
    }

    // TODO: 根据时间筛选（需要后端支持或前端日期计算）

    this.setData({
      orderList: filteredList
    })

    // 更新订单统计
    this.updateOrderStats()
  },

  // 更新订单统计数据
  updateOrderStats() {
    const stats = {
      pending: 0,
      shipping: 0,
      completed: 0
    }

    this.data.allOrderList.forEach(order => {
      if (order.statusValue === 'pending') {
        stats.pending++
      } else if (order.statusValue === 'shipping') {
        stats.shipping++
      } else if (order.statusValue === 'completed') {
        stats.completed++
      }
    })

    this.setData({
      orderStats: stats
    })
  },

  // 查看订单详情
  viewOrderDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.showToast({
      title: '订单详情功能开发中',
      icon: 'none'
    })
    // TODO: 跳转到订单详情页
    // wx.navigateTo({
    //   url: `/pages/order-detail/order-detail?id=${id}`
    // })
  },

  // 显示收益类别筛选
  showIncomeCategoryFilter() {
    const items = ['全部', '居间费', '分销商提成']
    const categoryValues = ['all', 'commission', 'distributor']
    
    wx.showActionSheet({
      itemList: items,
      success: (res) => {
        this.setData({
          incomeCategoryFilterText: items[res.tapIndex],
          incomeCategoryFilterValue: categoryValues[res.tapIndex]
        }, () => {
          this.filterIncomeList()
        })
      }
    })
  },

  // 显示收益时间范围筛选
  showIncomeTimeFilter() {
    const items = ['近一个月', '近三个月', '本季度', '本年度']
    wx.showActionSheet({
      itemList: items,
      success: (res) => {
        this.setData({
          incomeTimeFilterText: items[res.tapIndex]
        }, () => {
          this.filterIncomeList()
        })
      }
    })
  },

  // 过滤收益列表
  filterIncomeList() {
    let filteredList = this.data.allIncomeList

    // 根据收益类别筛选
    if (this.data.incomeCategoryFilterValue !== 'all') {
      filteredList = filteredList.filter(item => 
        item.category === this.data.incomeCategoryFilterValue
      )
    }

    // TODO: 根据时间范围筛选（需要日期计算）

    this.setData({
      incomeList: filteredList
    })
  },

  // 分销商搜索
  onDistributorSearch(e) {
    const keyword = e.detail.value
    this.setData({
      distributorKeyword: keyword
    }, () => {
      this.filterDistributorList()
    })
  },

  // 过滤分销商列表
  filterDistributorList() {
    let filteredList = this.data.allDistributorList

    // 根据状态筛选
    if (this.data.distributorStatusFilterValue !== 'all') {
      filteredList = filteredList.filter(item => 
        item.statusValue === this.data.distributorStatusFilterValue
      )
    }

    // 根据关键词搜索（姓名或手机号）
    if (this.data.distributorKeyword) {
      const keyword = this.data.distributorKeyword.toLowerCase()
      filteredList = filteredList.filter(item => 
        item.name.toLowerCase().includes(keyword)
      )
    }

    this.setData({
      distributorList: filteredList
    })

    // 更新统计数据
    this.updateDistributorStats()
  },

  // 更新分销商统计数据
  updateDistributorStats() {
    const stats = {
      pending: 0,
      approved: 0,
      rejected: 0
    }

    this.data.allDistributorList.forEach(distributor => {
      if (distributor.statusValue === 'pending') {
        stats.pending++
      } else if (distributor.statusValue === 'approved') {
        stats.approved++
      } else if (distributor.statusValue === 'rejected') {
        stats.rejected++
      }
    })

    this.setData({
      distributorStats: stats
    })
  },

  // 点击统计卡片筛选分销商状态
  filterByDistributorStatus(e) {
    const status = e.currentTarget.dataset.status
    
    // 如果点击的是当前已选中的状态，则取消筛选（显示全部）
    if (this.data.distributorStatusFilterValue === status) {
      this.setData({
        distributorStatusFilterValue: 'all'
      }, () => {
        this.filterDistributorList()
      })
    } else {
      this.setData({
        distributorStatusFilterValue: status
      }, () => {
        this.filterDistributorList()
      })
    }
  },

  // 查看分销商详情
  viewDistributorDetail(e) {
    const id = e.currentTarget.dataset.id
    // 从列表中找到对应的分销商数据
    const distributor = this.data.allDistributorList.find(item => item.id === id)
    if (distributor) {
      wx.navigateTo({
        url: `/pages/distributor-detail/distributor-detail?data=${encodeURIComponent(JSON.stringify(distributor))}`
      })
    }
  },

  // 重新提交分销商申请
  resubmitDistributor(e) {
    const item = e.currentTarget.dataset.item
    // 将分销商信息存储到本地，供分销商准入页面读取
    const resubmitData = {
      id: item.id,
      name: item.name,
      gender: item.gender || '',
      phone: item.phone || '',
      identity: item.identity,
      referrerName: item.referrerName || '',
      referrerPhone: item.referrerPhone || '',
      relationship: item.relationship || '',
      experience: item.experience || '',
      isResubmit: true
    }
    wx.setStorageSync('distributorResubmitData', resubmitData)
    
    // 跳转到分销商准入页面
    wx.navigateTo({
      url: '/pages/distributor-apply/distributor-apply?isResubmit=true'
    })
  }
})
