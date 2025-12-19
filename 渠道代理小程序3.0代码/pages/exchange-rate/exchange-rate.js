// pages/exchange-rate/exchange-rate.js
Page({
  data: {
    currentDate: '',
    searchKey: '',
    loading: false,
    rates: [
      { name: '美元', code: 'USD', rate: '7.2456' },
      { name: '欧元', code: 'EUR', rate: '7.8234' },
      { name: '英镑', code: 'GBP', rate: '9.1567' },
      { name: '日元', code: 'JPY', rate: '0.0478' },
      { name: '韩元', code: 'KRW', rate: '0.0052' },
      { name: '港币', code: 'HKD', rate: '0.9267' },
      { name: '澳元', code: 'AUD', rate: '4.6789' },
      { name: '加元', code: 'CAD', rate: '5.2345' },
      { name: '新加坡元', code: 'SGD', rate: '5.3456' },
      { name: '瑞士法郎', code: 'CHF', rate: '8.1234' },
      { name: '新西兰元', code: 'NZD', rate: '4.3210' },
      { name: '泰铢', code: 'THB', rate: '0.2134' },
      { name: '马来西亚林吉特', code: 'MYR', rate: '1.5678' },
      { name: '印度卢比', code: 'INR', rate: '0.0867' },
      { name: '俄罗斯卢布', code: 'RUB', rate: '0.0789' },
      { name: '越南盾', code: 'VND', rate: '0.00029' },
      { name: '印尼盾', code: 'IDR', rate: '0.00046' },
      { name: '菲律宾比索', code: 'PHP', rate: '0.1267' },
      { name: '阿联酋迪拉姆', code: 'AED', rate: '1.9723' },
      { name: '沙特里亚尔', code: 'SAR', rate: '1.9321' }
    ],
    filteredRates: []
  },

  onLoad() {
    this.setCurrentDate()
    this.setData({ filteredRates: this.data.rates })
    this.fetchRates()
  },

  setCurrentDate() {
    const now = new Date()
    const year = now.getFullYear()
    const month = String(now.getMonth() + 1).padStart(2, '0')
    const day = String(now.getDate()).padStart(2, '0')
    this.setData({ currentDate: `${year}-${month}-${day}` })
  },

  fetchRates() {
    this.setData({ loading: true })
    // 模拟API请求
    setTimeout(() => {
      this.setData({ loading: false })
    }, 500)
  },

  onSearchInput(e) {
    const key = e.detail.value.toLowerCase()
    this.setData({ searchKey: key })
    if (!key) {
      this.setData({ filteredRates: this.data.rates })
      return
    }
    const filtered = this.data.rates.filter(item => 
      item.name.toLowerCase().includes(key) || 
      item.code.toLowerCase().includes(key)
    )
    this.setData({ filteredRates: filtered })
  }
})
