// pages/hs-code/hs-code.js
Page({
  data: {
    searchKey: '',
    searched: false,
    hotKeywords: ['服装', '电子产品', '机械设备', '塑料制品', '钢铁', '家具'],
    results: [],
    allData: [
      { code: '6109100021', name: '棉制针织或钩编男式T恤衫', taxRate: '6%' },
      { code: '6109100022', name: '棉制针织或钩编女式T恤衫', taxRate: '6%' },
      { code: '6109909021', name: '化纤制针织或钩编男式T恤衫', taxRate: '6%' },
      { code: '8471300000', name: '便携式自动数据处理设备(重量≤10kg)', taxRate: '0%' },
      { code: '8471410000', name: '其他自动数据处理设备', taxRate: '0%' },
      { code: '8517120090', name: '其他移动电话', taxRate: '0%' },
      { code: '8542310000', name: '处理器及控制器', taxRate: '0%' },
      { code: '8471700090', name: '自动数据处理设备的存储部件', taxRate: '0%' },
      { code: '8428330000', name: '其他带式连续运货升降、输送机', taxRate: '5%' },
      { code: '8429520000', name: '上部360度旋转的机械铲', taxRate: '5%' },
      { code: '8431499900', name: '品目8426-8430所列机械的其他零件', taxRate: '5%' },
      { code: '3926909090', name: '其他塑料制品', taxRate: '6.5%' },
      { code: '3920109090', name: '其他非泡沫乙烯聚合物板、片、膜', taxRate: '6.5%' },
      { code: '3923210000', name: '乙烯聚合物制袋及包', taxRate: '6.5%' },
      { code: '7210490000', name: '其他镀锌的铁或非合金钢宽板材', taxRate: '4%' },
      { code: '7219340000', name: '冷轧不锈钢板材(宽≥600mm,0.5mm≤厚<1mm)', taxRate: '4%' },
      { code: '7208510000', name: '热轧非卷材(厚>10mm)', taxRate: '3%' },
      { code: '9403609990', name: '其他木家具', taxRate: '0%' },
      { code: '9401619000', name: '其他装软垫的木框架坐具', taxRate: '0%' },
      { code: '9403509990', name: '卧室用其他木家具', taxRate: '0%' }
    ]
  },

  onLoad() {},

  onSearchInput(e) {
    this.setData({ searchKey: e.detail.value })
  },

  onSearch() {
    const key = this.data.searchKey.toLowerCase()
    if (!key) {
      wx.showToast({ title: '请输入搜索内容', icon: 'none' })
      return
    }
    const results = this.data.allData.filter(item =>
      item.code.includes(key) || item.name.toLowerCase().includes(key)
    )
    this.setData({ results, searched: true })
  },

  onHotSearch(e) {
    const key = e.currentTarget.dataset.key
    this.setData({ searchKey: key })
    this.onSearch()
  },

  showDetail(e) {
    const item = e.currentTarget.dataset.item
    wx.showModal({
      title: 'HS编码详情',
      content: `编码：${item.code}\n名称：${item.name}\n税率：${item.taxRate}`,
      showCancel: false
    })
  }
})
