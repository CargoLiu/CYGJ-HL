// pages/info-detail/info-detail.js
Page({
  data: {
    images: [],
    type: ''
  },

  onLoad(options) {
    const type = options.type || 'business'
    this.setData({ type })
    this.loadImages(type)
  },

  loadImages(type) {
    // 根据类型设置对应的图片数组
    const imageMap = {
      business: [
        { url: '/images/about/business-intro.jpg' }  // 业务介绍
      ],
      distribution: [
        { url: '/images/info/distribution-mode.jpg' }  // 分销模式
      ],
      manual: [
        { url: '/images/jiamengshouce.png' }  // 加盟手册
      ]
    }

    this.setData({
      images: imageMap[type] || imageMap.business
    })

    // 设置导航栏标题
    const titleMap = {
      business: '业务介绍',
      distribution: '分销模式',
      manual: '加盟手册'
    }
    wx.setNavigationBarTitle({
      title: titleMap[type] || '详情'
    })
  },

  // 预览图片
  previewImage(e) {
    const index = e.currentTarget.dataset.index
    const urls = this.data.images.map(item => item.url)
    
    wx.previewImage({
      current: urls[index],
      urls: urls
    })
  },

  // 分享给好友
  onShareAppMessage() {
    const titleMap = {
      business: '漕邦国际物流 - 业务介绍',
      distribution: '漕邦国际物流 - 分销模式',
      manual: '漕邦国际物流 - 加盟手册'
    }
    
    return {
      title: titleMap[this.data.type] || '漕邦国际物流',
      path: `/pages/info-detail/info-detail?type=${this.data.type}`,
      imageUrl: this.data.images[0]?.url || ''
    }
  }
})
