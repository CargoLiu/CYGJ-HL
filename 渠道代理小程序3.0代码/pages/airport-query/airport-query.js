// pages/airport-query/airport-query.js
Page({
  data: {
    searchKey: '',
    searched: false,
    filteredAirports: [],
    airports: [
      { code: 'PVG', nameEn: 'SHANGHAI PUDONG INTL', nameCn: '上海浦东国际机场', city: '上海', country: '中国' },
      { code: 'SHA', nameEn: 'SHANGHAI HONGQIAO INTL', nameCn: '上海虹桥国际机场', city: '上海', country: '中国' },
      { code: 'PEK', nameEn: 'BEIJING CAPITAL INTL', nameCn: '北京首都国际机场', city: '北京', country: '中国' },
      { code: 'PKX', nameEn: 'BEIJING DAXING INTL', nameCn: '北京大兴国际机场', city: '北京', country: '中国' },
      { code: 'CAN', nameEn: 'GUANGZHOU BAIYUN INTL', nameCn: '广州白云国际机场', city: '广州', country: '中国' },
      { code: 'SZX', nameEn: 'SHENZHEN BAOAN INTL', nameCn: '深圳宝安国际机场', city: '深圳', country: '中国' },
      { code: 'CTU', nameEn: 'CHENGDU SHUANGLIU INTL', nameCn: '成都双流国际机场', city: '成都', country: '中国' },
      { code: 'HKG', nameEn: 'HONG KONG INTL', nameCn: '香港国际机场', city: '香港', country: '中国香港' },
      { code: 'NRT', nameEn: 'NARITA INTL', nameCn: '成田国际机场', city: '东京', country: '日本' },
      { code: 'HND', nameEn: 'TOKYO HANEDA INTL', nameCn: '东京羽田国际机场', city: '东京', country: '日本' },
      { code: 'KIX', nameEn: 'KANSAI INTL', nameCn: '关西国际机场', city: '大阪', country: '日本' },
      { code: 'ICN', nameEn: 'INCHEON INTL', nameCn: '仁川国际机场', city: '首尔', country: '韩国' },
      { code: 'SIN', nameEn: 'SINGAPORE CHANGI', nameCn: '新加坡樟宜机场', city: '新加坡', country: '新加坡' },
      { code: 'BKK', nameEn: 'SUVARNABHUMI INTL', nameCn: '素万那普国际机场', city: '曼谷', country: '泰国' },
      { code: 'KUL', nameEn: 'KUALA LUMPUR INTL', nameCn: '吉隆坡国际机场', city: '吉隆坡', country: '马来西亚' },
      { code: 'DXB', nameEn: 'DUBAI INTL', nameCn: '迪拜国际机场', city: '迪拜', country: '阿联酋' },
      { code: 'JFK', nameEn: 'JOHN F KENNEDY INTL', nameCn: '肯尼迪国际机场', city: '纽约', country: '美国' },
      { code: 'LAX', nameEn: 'LOS ANGELES INTL', nameCn: '洛杉矶国际机场', city: '洛杉矶', country: '美国' },
      { code: 'ORD', nameEn: 'CHICAGO OHARE INTL', nameCn: '芝加哥奥黑尔国际机场', city: '芝加哥', country: '美国' },
      { code: 'SFO', nameEn: 'SAN FRANCISCO INTL', nameCn: '旧金山国际机场', city: '旧金山', country: '美国' },
      { code: 'LHR', nameEn: 'LONDON HEATHROW', nameCn: '伦敦希思罗机场', city: '伦敦', country: '英国' },
      { code: 'CDG', nameEn: 'PARIS CHARLES DE GAULLE', nameCn: '巴黎戴高乐机场', city: '巴黎', country: '法国' },
      { code: 'FRA', nameEn: 'FRANKFURT INTL', nameCn: '法兰克福国际机场', city: '法兰克福', country: '德国' },
      { code: 'AMS', nameEn: 'AMSTERDAM SCHIPHOL', nameCn: '阿姆斯特丹史基浦机场', city: '阿姆斯特丹', country: '荷兰' },
      { code: 'SYD', nameEn: 'SYDNEY KINGSFORD SMITH', nameCn: '悉尼金斯福德·史密斯机场', city: '悉尼', country: '澳大利亚' },
      { code: 'MEL', nameEn: 'MELBOURNE TULLAMARINE', nameCn: '墨尔本机场', city: '墨尔本', country: '澳大利亚' }
    ]
  },

  onLoad() {
    this.setData({ filteredAirports: this.data.airports })
  },

  onSearchInput(e) {
    this.setData({ searchKey: e.detail.value })
  },

  onSearch() {
    const key = this.data.searchKey.toLowerCase()
    if (!key) {
      this.setData({ filteredAirports: this.data.airports, searched: false })
      return
    }
    const filtered = this.data.airports.filter(item =>
      item.code.toLowerCase().includes(key) ||
      item.nameEn.toLowerCase().includes(key) ||
      item.nameCn.includes(key) ||
      item.city.includes(key) ||
      item.country.includes(key)
    )
    this.setData({ filteredAirports: filtered, searched: true })
  },

  showDetail(e) {
    const item = e.currentTarget.dataset.item
    wx.showModal({
      title: '机场详情',
      content: `三字码：${item.code}\n英文名：${item.nameEn}\n中文名：${item.nameCn}\n城市：${item.city}\n国家：${item.country}`,
      showCancel: false
    })
  }
})
