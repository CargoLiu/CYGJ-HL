// pages/settings/settings.js
const app = getApp()

Page({
  data: {
    userInfo: {},
    // 修改手机号相关
    showPhoneModal: false,
    phoneStep: 1, // 1-验证原手机号, 2-输入新手机号
    oldVerifyCode: '',
    newPhone: '',
    newVerifyCode: '',
    oldCodeCountdown: 0,
    newCodeCountdown: 0,
    oldTimer: null,
    newTimer: null,
    // 修改密码相关
    showPasswordModal: false,
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  },

  onLoad() {
    this.loadUserInfo()
  },

  onShow() {
    this.loadUserInfo()
  },

  // 加载用户信息
  loadUserInfo() {
    const userInfo = app.globalData.userInfo || {}
    this.setData({ userInfo })
  },

  // 修改头像
  changeAvatar() {
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempFilePath = res.tempFilePaths[0]
        wx.showLoading({ title: '上传中...' })
        setTimeout(() => {
          wx.hideLoading()
          app.globalData.userInfo.avatar = tempFilePath
          this.setData({ 'userInfo.avatar': tempFilePath })
          wx.showToast({ title: '头像修改成功', icon: 'success' })
        }, 1000)
      }
    })
  },

  // 修改昵称
  changeName() {
    wx.showModal({
      title: '修改昵称',
      editable: true,
      placeholderText: '请输入新昵称',
      content: this.data.userInfo.name || '',
      success: (res) => {
        if (res.confirm && res.content) {
          app.globalData.userInfo.name = res.content
          this.setData({ 'userInfo.name': res.content })
          wx.showToast({ title: '昵称修改成功', icon: 'success' })
        }
      }
    })
  },

  // ========== 修改手机号相关 ==========
  changePhone() {
    this.setData({
      showPhoneModal: true,
      phoneStep: 1,
      oldVerifyCode: '',
      newPhone: '',
      newVerifyCode: ''
    })
  },

  closePhoneModal() {
    this.setData({ showPhoneModal: false })
    this.clearTimers()
  },

  preventClose() {},

  onOldCodeInput(e) {
    this.setData({ oldVerifyCode: e.detail.value })
  },

  onNewPhoneInput(e) {
    this.setData({ newPhone: e.detail.value })
  },

  onNewCodeInput(e) {
    this.setData({ newVerifyCode: e.detail.value })
  },

  // 发送原手机号验证码
  sendOldPhoneCode() {
    if (this.data.oldCodeCountdown > 0) return
    const phone = this.data.userInfo.phone
    wx.showLoading({ title: '发送中...' })
    setTimeout(() => {
      wx.hideLoading()
      wx.showToast({ title: '验证码已发送', icon: 'success' })
      this.startOldCountdown()
    }, 500)
  },

  startOldCountdown() {
    this.setData({ oldCodeCountdown: 60 })
    this.data.oldTimer = setInterval(() => {
      const countdown = this.data.oldCodeCountdown - 1
      if (countdown <= 0) {
        clearInterval(this.data.oldTimer)
        this.setData({ oldCodeCountdown: 0 })
      } else {
        this.setData({ oldCodeCountdown: countdown })
      }
    }, 1000)
  },

  // 发送新手机号验证码
  sendNewPhoneCode() {
    if (this.data.newCodeCountdown > 0) return
    const phone = this.data.newPhone
    if (!this.validatePhone(phone)) {
      wx.showToast({ title: '请输入正确的手机号', icon: 'none' })
      return
    }
    wx.showLoading({ title: '发送中...' })
    setTimeout(() => {
      wx.hideLoading()
      wx.showToast({ title: '验证码已发送', icon: 'success' })
      this.startNewCountdown()
    }, 500)
  },

  startNewCountdown() {
    this.setData({ newCodeCountdown: 60 })
    this.data.newTimer = setInterval(() => {
      const countdown = this.data.newCodeCountdown - 1
      if (countdown <= 0) {
        clearInterval(this.data.newTimer)
        this.setData({ newCodeCountdown: 0 })
      } else {
        this.setData({ newCodeCountdown: countdown })
      }
    }, 1000)
  },

  confirmPhoneStep() {
    if (this.data.phoneStep === 1) {
      // 验证原手机号验证码
      if (!this.data.oldVerifyCode || this.data.oldVerifyCode.length !== 6) {
        wx.showToast({ title: '请输入6位验证码', icon: 'none' })
        return
      }
      wx.showLoading({ title: '验证中...' })
      setTimeout(() => {
        wx.hideLoading()
        // 模拟验证成功，进入下一步
        this.setData({ phoneStep: 2 })
      }, 500)
    } else {
      // 验证新手机号
      if (!this.validatePhone(this.data.newPhone)) {
        wx.showToast({ title: '请输入正确的手机号', icon: 'none' })
        return
      }
      if (this.data.newPhone === this.data.userInfo.phone) {
        wx.showToast({ title: '新手机号不能与原手机号相同', icon: 'none' })
        return
      }
      if (!this.data.newVerifyCode || this.data.newVerifyCode.length !== 6) {
        wx.showToast({ title: '请输入6位验证码', icon: 'none' })
        return
      }
      wx.showLoading({ title: '修改中...' })
      setTimeout(() => {
        wx.hideLoading()
        app.globalData.userInfo.phone = this.data.newPhone
        wx.setStorageSync('userInfo', app.globalData.userInfo)
        this.setData({ 'userInfo.phone': this.data.newPhone, showPhoneModal: false })
        this.clearTimers()
        wx.showToast({ title: '手机号修改成功', icon: 'success' })
      }, 500)
    }
  },

  validatePhone(phone) {
    return /^1[3-9]\d{9}$/.test(phone)
  },

  clearTimers() {
    if (this.data.oldTimer) clearInterval(this.data.oldTimer)
    if (this.data.newTimer) clearInterval(this.data.newTimer)
    this.setData({ oldCodeCountdown: 0, newCodeCountdown: 0 })
  },

  // ========== 修改密码相关 ==========
  changePassword() {
    this.setData({
      showPasswordModal: true,
      oldPassword: '',
      newPassword: '',
      confirmPassword: ''
    })
  },

  closePasswordModal() {
    this.setData({ showPasswordModal: false })
  },

  onOldPasswordInput(e) {
    this.setData({ oldPassword: e.detail.value })
  },

  onNewPasswordInput(e) {
    this.setData({ newPassword: e.detail.value })
  },

  onConfirmPasswordInput(e) {
    this.setData({ confirmPassword: e.detail.value })
  },

  confirmPassword() {
    const { oldPassword, newPassword, confirmPassword } = this.data
    if (!oldPassword) {
      wx.showToast({ title: '请输入原密码', icon: 'none' })
      return
    }
    if (!newPassword || newPassword.length < 6 || newPassword.length > 20) {
      wx.showToast({ title: '新密码需为6-20位', icon: 'none' })
      return
    }
    if (newPassword !== confirmPassword) {
      wx.showToast({ title: '两次输入的密码不一致', icon: 'none' })
      return
    }
    if (oldPassword === newPassword) {
      wx.showToast({ title: '新密码不能与原密码相同', icon: 'none' })
      return
    }
    wx.showLoading({ title: '修改中...' })
    setTimeout(() => {
      wx.hideLoading()
      this.setData({ showPasswordModal: false })
      wx.showToast({ title: '密码修改成功', icon: 'success' })
    }, 500)
  },

  onUnload() {
    this.clearTimers()
  }
})
