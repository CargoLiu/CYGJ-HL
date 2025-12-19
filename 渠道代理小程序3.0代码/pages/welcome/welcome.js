// pages/welcome/welcome.js - 欢迎启动页逻辑
Page({
  /**
   * 页面的初始数据
   */
  data: {
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    // 2.5秒后跳转到加盟引导页
    setTimeout(() => {
      wx.redirectTo({
        url: '/pages/onboarding/onboarding',
        fail: (err) => {
          console.error('跳转加盟引导页失败:', err);
          // 如果跳转失败，直接跳转到首页
          wx.switchTab({
            url: '/pages/index/index',
            fail: (err2) => {
              console.error('跳转首页也失败:', err2);
            }
          });
        }
      });
    }, 2500);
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
