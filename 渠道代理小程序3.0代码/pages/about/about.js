// pages/about/about.js
Page({
  data: {
    images: [
      {
        url: '/images/about/company.jpg'   // 公司介绍
      },
      {
        url: '/images/about/business-intro.jpg'  // 业务介绍
      }
    ]
  },

  onLoad() {},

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
    return {
      title: '漕邦国际物流 - 专业外贸物流服务20余年',
      path: '/pages/about/about',
      imageUrl: '/images/about/company.jpg'
    }
  }
})
