// pages/lead-detail/lead-detail.js
Page({
  data: {
    leadData: {}
  },

  onLoad(options) {
    // 支持通过id参数加载数据
    if (options.id) {
      this.loadLeadDataById(options.id)
    } else if (options.data) {
      // 兼容旧的data参数方式
      try {
        const leadData = JSON.parse(decodeURIComponent(options.data))
        this.setData({
          leadData: leadData
        })
        console.log('客户详情数据：', leadData)
      } catch (e) {
        console.error('解析客户数据失败：', e)
        this.showLoadError()
      }
    } else {
      this.showLoadError()
    }
  },

  // 根据ID加载客户数据
  loadLeadDataById(id) {
    try {
      const submittedLeads = wx.getStorageSync('submittedLeads') || []
      const leadData = submittedLeads.find(lead => lead.id == id)
      
      if (leadData) {
        this.setData({
          leadData: leadData
        })
        console.log('客户详情数据：', leadData)
      } else {
        // 如果本地存储没有找到，显示空数据提示
        wx.showToast({
          title: '未找到客户数据',
          icon: 'none'
        })
      }
    } catch (e) {
      console.error('加载客户数据失败：', e)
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
    const phone = this.data.leadData.phone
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
