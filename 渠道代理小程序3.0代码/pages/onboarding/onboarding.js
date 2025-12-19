// pages/onboarding/onboarding.js - 加盟引导页逻辑
Page({
  /**
   * 页面的初始数据
   */
  data: {
  },

  /**
   * 我要加盟
   */
  goToJoin() {
    wx.navigateTo({
      url: '/pages/join-apply/join-apply',
      fail: (err) => {
        console.error('跳转加盟申请页失败:', err);
        wx.showToast({
          title: '页面跳转失败',
          icon: 'none'
        });
      }
    });
  },

  /**
   * 了解详情
   */
  goToDetail() {
    wx.navigateTo({
      url: '/pages/info-detail/info-detail?type=manual',
      fail: (err) => {
        console.error('跳转详情页失败:', err);
        wx.showToast({
          title: '页面跳转失败',
          icon: 'none'
        });
      }
    });
  },

  /**
   * 关于漕邦
   */
  goToAbout() {
    wx.navigateTo({
      url: '/pages/about/about',
      fail: (err) => {
        console.error('跳转关于页失败:', err);
        wx.showToast({
          title: '页面跳转失败',
          icon: 'none'
        });
      }
    });
  },

  /**
   * 加盟手册
   */
  goToManual() {
    wx.navigateTo({
      url: '/pages/info-detail/info-detail?type=manual',
      fail: (err) => {
        console.error('跳转加盟手册失败:', err);
        wx.showToast({
          title: '页面跳转失败',
          icon: 'none'
        });
      }
    });
  },

  /**
   * 常见问题
   */
  goToFAQ() {
    wx.navigateTo({
      url: '/pages/faq/faq'
    });
  },

  /**
   * 联系我们
   */
  contactUs() {
    wx.showModal({
      title: '联系我们',
      content: `渠道经理电话：13800138000\n工作时间：8:30-17:30`,
      showCancel: true,
      cancelText: '取消',
      confirmText: '拨打电话',
      success: (res) => {
        if (res.confirm) {
          wx.makePhoneCall({
            phoneNumber: '13800138000',
            fail: (err) => {
              console.error('拨打电话失败:', err);
            }
          });
        }
      }
    });
  },

  /**
   * 已有账号，立即登录
   */
  goToLogin() {
    // 跳转到登录页面
    wx.navigateTo({
      url: '/pages/login/login',
      fail: (err) => {
        console.error('跳转登录页失败:', err);
        wx.showToast({
          title: '页面跳转失败',
          icon: 'none'
        });
      }
    });
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {
  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {
  }
});
