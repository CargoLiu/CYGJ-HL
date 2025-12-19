// pages/container-query/container-query.js
Page({
  data: {
    searchKey: '',
    filteredContainers: [],
    containers: [
      {
        code: '20GP',
        name: '20尺普通干货柜',
        nameEn: '20ft General Purpose Container',
        outerSize: '6.058m × 2.438m × 2.591m',
        innerSize: '5.898m × 2.352m × 2.393m',
        volume: '33.2 CBM',
        payload: '约28吨'
      },
      {
        code: '40GP',
        name: '40尺普通干货柜',
        nameEn: '40ft General Purpose Container',
        outerSize: '12.192m × 2.438m × 2.591m',
        innerSize: '12.032m × 2.352m × 2.393m',
        volume: '67.7 CBM',
        payload: '约26吨'
      },
      {
        code: '40HC/40HQ',
        name: '40尺高柜',
        nameEn: '40ft High Cube Container',
        outerSize: '12.192m × 2.438m × 2.896m',
        innerSize: '12.032m × 2.352m × 2.698m',
        volume: '76.3 CBM',
        payload: '约26吨'
      },
      {
        code: '45HC/45HQ',
        name: '45尺高柜',
        nameEn: '45ft High Cube Container',
        outerSize: '13.716m × 2.438m × 2.896m',
        innerSize: '13.556m × 2.352m × 2.698m',
        volume: '86.0 CBM',
        payload: '约25吨'
      },
      {
        code: '20RF',
        name: '20尺冷藏柜',
        nameEn: '20ft Reefer Container',
        outerSize: '6.058m × 2.438m × 2.591m',
        innerSize: '5.444m × 2.268m × 2.272m',
        volume: '28.1 CBM',
        payload: '约21吨'
      },
      {
        code: '40RF',
        name: '40尺冷藏柜',
        nameEn: '40ft Reefer Container',
        outerSize: '12.192m × 2.438m × 2.591m',
        innerSize: '11.561m × 2.268m × 2.198m',
        volume: '57.8 CBM',
        payload: '约26吨'
      },
      {
        code: '40RH',
        name: '40尺高冷藏柜',
        nameEn: '40ft High Cube Reefer Container',
        outerSize: '12.192m × 2.438m × 2.896m',
        innerSize: '11.561m × 2.268m × 2.503m',
        volume: '65.6 CBM',
        payload: '约26吨'
      },
      {
        code: '20OT',
        name: '20尺开顶柜',
        nameEn: '20ft Open Top Container',
        outerSize: '6.058m × 2.438m × 2.591m',
        innerSize: '5.898m × 2.352m × 2.342m',
        volume: '32.5 CBM',
        payload: '约28吨'
      },
      {
        code: '40OT',
        name: '40尺开顶柜',
        nameEn: '40ft Open Top Container',
        outerSize: '12.192m × 2.438m × 2.591m',
        innerSize: '12.032m × 2.352m × 2.342m',
        volume: '66.4 CBM',
        payload: '约26吨'
      },
      {
        code: '20FR',
        name: '20尺框架柜',
        nameEn: '20ft Flat Rack Container',
        outerSize: '6.058m × 2.438m × 2.591m',
        innerSize: '5.638m × 2.228m × 2.233m',
        volume: '-',
        payload: '约28吨'
      },
      {
        code: '40FR',
        name: '40尺框架柜',
        nameEn: '40ft Flat Rack Container',
        outerSize: '12.192m × 2.438m × 2.591m',
        innerSize: '11.784m × 2.228m × 1.981m',
        volume: '-',
        payload: '约40吨'
      },
      {
        code: '20TK',
        name: '20尺罐式柜',
        nameEn: '20ft Tank Container',
        outerSize: '6.058m × 2.438m × 2.591m',
        innerSize: '直径约2.29m',
        volume: '21-26 KL',
        payload: '约26吨'
      },
      {
        code: '20PF',
        name: '20尺平板柜',
        nameEn: '20ft Platform Container',
        outerSize: '6.058m × 2.438m × 0.233m',
        innerSize: '5.898m × 2.352m × -',
        volume: '-',
        payload: '约28吨'
      },
      {
        code: '40PF',
        name: '40尺平板柜',
        nameEn: '40ft Platform Container',
        outerSize: '12.192m × 2.438m × 0.635m',
        innerSize: '12.032m × 2.352m × -',
        volume: '-',
        payload: '约40吨'
      }
    ]
  },

  onLoad() {
    this.setData({ filteredContainers: this.data.containers })
  },

  onSearchInput(e) {
    const key = e.detail.value.toLowerCase()
    this.setData({ searchKey: key })
    if (!key) {
      this.setData({ filteredContainers: this.data.containers })
      return
    }
    const filtered = this.data.containers.filter(item =>
      item.code.toLowerCase().includes(key) ||
      item.name.includes(key) ||
      item.nameEn.toLowerCase().includes(key)
    )
    this.setData({ filteredContainers: filtered })
  },

  showDetail(e) {
    const item = e.currentTarget.dataset.item
    wx.showModal({
      title: item.code + ' ' + item.name,
      content: `英文名：${item.nameEn}\n外尺寸：${item.outerSize}\n内尺寸：${item.innerSize}\n容积：${item.volume}\n载重：${item.payload}`,
      showCancel: false
    })
  }
})
