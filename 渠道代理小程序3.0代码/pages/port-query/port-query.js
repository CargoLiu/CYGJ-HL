// pages/port-query/port-query.js
Page({
  data: {
    searchKey: '',
    searched: false,
    filteredPorts: [],
    ports: [
      { code: 'CNSHA', nameEn: 'SHANGHAI', nameCn: '上海', country: '中国' },
      { code: 'CNNGB', nameEn: 'NINGBO', nameCn: '宁波', country: '中国' },
      { code: 'CNSHE', nameEn: 'SHENZHEN', nameCn: '深圳', country: '中国' },
      { code: 'CNQIN', nameEn: 'QINGDAO', nameCn: '青岛', country: '中国' },
      { code: 'CNTAO', nameEn: 'TIANJIN', nameCn: '天津', country: '中国' },
      { code: 'CNXMN', nameEn: 'XIAMEN', nameCn: '厦门', country: '中国' },
      { code: 'CNGUA', nameEn: 'GUANGZHOU', nameCn: '广州', country: '中国' },
      { code: 'CNDAL', nameEn: 'DALIAN', nameCn: '大连', country: '中国' },
      { code: 'HKHKG', nameEn: 'HONG KONG', nameCn: '香港', country: '中国香港' },
      { code: 'SGSIN', nameEn: 'SINGAPORE', nameCn: '新加坡', country: '新加坡' },
      { code: 'KRPUS', nameEn: 'BUSAN', nameCn: '釜山', country: '韩国' },
      { code: 'JPYOK', nameEn: 'YOKOHAMA', nameCn: '横滨', country: '日本' },
      { code: 'JPTYO', nameEn: 'TOKYO', nameCn: '东京', country: '日本' },
      { code: 'JPOSA', nameEn: 'OSAKA', nameCn: '大阪', country: '日本' },
      { code: 'JPKOB', nameEn: 'KOBE', nameCn: '神户', country: '日本' },
      { code: 'USNYC', nameEn: 'NEW YORK', nameCn: '纽约', country: '美国' },
      { code: 'USLAX', nameEn: 'LOS ANGELES', nameCn: '洛杉矶', country: '美国' },
      { code: 'USLGB', nameEn: 'LONG BEACH', nameCn: '长滩', country: '美国' },
      { code: 'USSEA', nameEn: 'SEATTLE', nameCn: '西雅图', country: '美国' },
      { code: 'USOAK', nameEn: 'OAKLAND', nameCn: '奥克兰', country: '美国' },
      { code: 'GBFXT', nameEn: 'FELIXSTOWE', nameCn: '费利克斯托', country: '英国' },
      { code: 'GBSOU', nameEn: 'SOUTHAMPTON', nameCn: '南安普顿', country: '英国' },
      { code: 'DEHAM', nameEn: 'HAMBURG', nameCn: '汉堡', country: '德国' },
      { code: 'NLRTM', nameEn: 'ROTTERDAM', nameCn: '鹿特丹', country: '荷兰' },
      { code: 'BEANR', nameEn: 'ANTWERP', nameCn: '安特卫普', country: '比利时' },
      { code: 'FRLEH', nameEn: 'LE HAVRE', nameCn: '勒阿弗尔', country: '法国' },
      { code: 'AEDXB', nameEn: 'DUBAI', nameCn: '迪拜', country: '阿联酋' },
      { code: 'MYPKG', nameEn: 'PORT KLANG', nameCn: '巴生港', country: '马来西亚' },
      { code: 'THBKK', nameEn: 'BANGKOK', nameCn: '曼谷', country: '泰国' },
      { code: 'VNSGN', nameEn: 'HO CHI MINH', nameCn: '胡志明', country: '越南' },
      { code: 'VNHPH', nameEn: 'HAI PHONG', nameCn: '海防', country: '越南' },
      { code: 'AUMEL', nameEn: 'MELBOURNE', nameCn: '墨尔本', country: '澳大利亚' },
      { code: 'AUSYD', nameEn: 'SYDNEY', nameCn: '悉尼', country: '澳大利亚' }
    ]
  },

  onLoad() {
    this.setData({ filteredPorts: this.data.ports })
  },

  onSearchInput(e) {
    this.setData({ searchKey: e.detail.value })
  },

  onSearch() {
    const key = this.data.searchKey.toLowerCase()
    if (!key) {
      this.setData({ filteredPorts: this.data.ports, searched: false })
      return
    }
    const filtered = this.data.ports.filter(item =>
      item.code.toLowerCase().includes(key) ||
      item.nameEn.toLowerCase().includes(key) ||
      item.nameCn.includes(key) ||
      item.country.includes(key)
    )
    this.setData({ filteredPorts: filtered, searched: true })
  },

  showDetail(e) {
    const item = e.currentTarget.dataset.item
    wx.showModal({
      title: '港口详情',
      content: `五字码：${item.code}\n英文名：${item.nameEn}\n中文名：${item.nameCn}\n国家/地区：${item.country}`,
      showCancel: false
    })
  }
})
