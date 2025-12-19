// pages/distributor-detail/distributor-detail.js
Page({
  data: {
    distributorData: {}
  },

  onLoad(options) {
    if (options.data) {
      try {
        const distributorData = JSON.parse(decodeURIComponent(options.data))
        // 处理性别显示
        if (distributorData.gender) {
          distributorData.genderText = distributorData.gender === 'male' ? '男' : '女'
        }
        this.setData({
          distributorData: distributorData
        })
        console.log('分销商详情数据：', distributorData)
      } catch (e) {
        console.error('解析分销商数据失败：', e)
        this.showLoadError()
      }
    } else {
      this.showLoadError()
    }
  },

  // 显示加载错误
  showLoadError() {
    wx.showToast({
      title: '数据加载失败',
      icon: 'none'
    })
    setTimeout(() => {
      wx.navigateBack()
    }, 1500)
  },

  // 拨打电话
  makePhoneCall() {
    const phone = this.data.distributorData.phone
    if (!phone) {
      wx.showToast({
        title: '没有电话号码',
        icon: 'none'
      })
      return
    }

    wx.makePhoneCall({
      phoneNumber: phone,
      success: () => {
        console.log('拨打电话成功')
      },
      fail: (err) => {
        console.error('拨打电话失败:', err)
        wx.showToast({
          title: '拨打失败',
          icon: 'none'
        })
      }
    })
  }
})
