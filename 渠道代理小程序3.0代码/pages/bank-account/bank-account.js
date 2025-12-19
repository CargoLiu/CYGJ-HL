// pages/bank-account/bank-account.js
const app = getApp()

Page({
  data: {
    isEditing: false,
    bankInfo: {
      accountName: '',
      cardNumber: '',
      bankName: '',
      branchName: ''
    },
    originalBankInfo: null
  },

  onLoad() {
    this.loadBankInfo()
  },

  // 加载收款账号信息
  loadBankInfo() {
    // TODO: 这里应该调用后端API获取用户的收款账号信息
    // 先尝试从本地存储读取
    const savedBankInfo = wx.getStorageSync('bankAccountInfo')
    
    if (savedBankInfo && savedBankInfo.accountName && savedBankInfo.cardNumber) {
      this.setData({
        bankInfo: savedBankInfo,
        isEditing: false
      })
    } else {
      // 没有收款账号，进入编辑模式
      this.setData({
        isEditing: true
      })
    }
  },

  // 输入处理
  onInput(e) {
    const field = e.currentTarget.dataset.field
    this.setData({
      [`bankInfo.${field}`]: e.detail.value
    })
  },

  // 开始编辑
  startEdit() {
    this.setData({
      originalBankInfo: { ...this.data.bankInfo },
      isEditing: true
    })
  },

  // 取消编辑
  cancelEdit() {
    if (this.data.originalBankInfo) {
      this.setData({
        bankInfo: this.data.originalBankInfo,
        originalBankInfo: null,
        isEditing: false
      })
    }
  },

  // 保存收款账号
  save() {
    const { accountName, cardNumber, bankName, branchName } = this.data.bankInfo

    // 验证必填字段
    if (!accountName) {
      wx.showToast({ title: '请输入持卡人姓名', icon: 'none' })
      return
    }
    if (!cardNumber) {
      wx.showToast({ title: '请输入银行卡号', icon: 'none' })
      return
    }
    if (!bankName) {
      wx.showToast({ title: '请输入开户银行', icon: 'none' })
      return
    }
    if (!branchName) {
      wx.showToast({ title: '请输入开户行名称', icon: 'none' })
      return
    }

    // 验证银行卡号格式（简单验证：16-19位数字）
    const cardNumberClean = cardNumber.replace(/\s/g, '')
    if (!/^\d{16,19}$/.test(cardNumberClean)) {
      wx.showToast({ title: '请输入正确的银行卡号', icon: 'none' })
      return
    }

    // TODO: 调用后端API保存收款账号信息
    wx.showLoading({ title: '保存中...' })
    
    setTimeout(() => {
      // 保存到本地存储
      wx.setStorageSync('bankAccountInfo', this.data.bankInfo)
      
      wx.hideLoading()
      wx.showToast({ title: '保存成功', icon: 'success' })
      this.setData({
        isEditing: false,
        originalBankInfo: null
      })
    }, 1000)
  }
})
