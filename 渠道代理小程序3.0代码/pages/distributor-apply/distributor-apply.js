// pages/distributor-apply/distributor-apply.js
Page({
  data: {
    formData: {
      name: '',
      gender: '',
      phone: '',
      identityIndex: -1,
      identity: '',
      identityOther: '',
      referrerName: '张经理',
      referrerPhone: '13800138000',
      relationship: '',
      experience: ''
    },
    // 性别选项
    genderOptions: [
      { label: '男', value: 'male' },
      { label: '女', value: 'female' }
    ],
    // 社会身份选项
    identityOptions: [
      '国际物流从业者',
      '外贸企业负责人/采购',
      '商协会/产业园工作人员',
      '财税/货代中介',
      '其他'
    ],
    // 提交相关
    submitting: false,
    canSubmit: false
  },

  onLoad(options) {
    // 检查是否是重新提交
    if (options.isResubmit === 'true') {
      this.loadResubmitData()
    } else {
      // 自动填充推荐人信息（从全局数据或上一页传入）
      this.setData({
        'formData.referrerName': '张经理',
        'formData.referrerPhone': '13800138000'
      })
    }
  },

  // 加载重新提交的数据
  loadResubmitData() {
    try {
      const resubmitData = wx.getStorageSync('distributorResubmitData')
      if (resubmitData && resubmitData.isResubmit) {
        // 查找身份类型对应的索引
        let identityIndex = this.data.identityOptions.indexOf(resubmitData.identity)
        let identityOther = ''
        
        // 如果找不到，可能是"其他"类型
        if (identityIndex === -1) {
          identityIndex = 4 // "其他"的索引
          identityOther = resubmitData.identity
        }

        this.setData({
          'formData.id': resubmitData.id,
          'formData.name': resubmitData.name || '',
          'formData.gender': resubmitData.gender || '',
          'formData.phone': resubmitData.phone || '',
          'formData.identityIndex': identityIndex,
          'formData.identity': identityIndex !== -1 ? this.data.identityOptions[identityIndex] : '',
          'formData.identityOther': identityOther,
          'formData.referrerName': resubmitData.referrerName || '张经理',
          'formData.referrerPhone': resubmitData.referrerPhone || '13800138000',
          'formData.relationship': resubmitData.relationship || '',
          'formData.experience': resubmitData.experience || '',
          'formData.isResubmit': true
        }, () => {
          this.updateCanSubmit()
        })

        // 清除本地存储的重新提交数据
        wx.removeStorageSync('distributorResubmitData')
        
        wx.showToast({
          title: '已加载之前的申请信息',
          icon: 'none'
        })
      }
    } catch (e) {
      console.error('加载重新提交数据失败：', e)
    }
  },


  // 输入姓名
  onNameInput(e) {
    const value = e.detail.value
    // 仅允许中文和英文
    const filteredValue = value.replace(/[^a-zA-Z\u4e00-\u9fa5]/g, '')
    this.setData({
      'formData.name': filteredValue
    }, () => {
      this.updateCanSubmit()
    })
  },

  // 选择性别
  onGenderChange(e) {
    this.setData({
      'formData.gender': e.detail.value
    }, () => {
      this.updateCanSubmit()
    })
  },

  // 输入手机号
  onPhoneInput(e) {
    this.setData({
      'formData.phone': e.detail.value
    }, () => {
      this.updateCanSubmit()
    })
  },


  // 输入与您的关系
  onRelationshipInput(e) {
    this.setData({
      'formData.relationship': e.detail.value
    }, () => {
      this.updateCanSubmit()
    })
  },

  // 选择社会身份
  onIdentityChange(e) {
    const index = parseInt(e.detail.value)
    this.setData({
      'formData.identityIndex': index,
      'formData.identity': this.data.identityOptions[index]
    }, () => {
      this.updateCanSubmit()
    })
  },

  // 输入其他身份
  onIdentityOtherInput(e) {
    this.setData({
      'formData.identityOther': e.detail.value
    })
  },

  // 输入推荐人姓名
  onReferrerNameInput(e) {
    this.setData({
      'formData.referrerName': e.detail.value
    }, () => {
      this.updateCanSubmit()
    })
  },

  // 输入推荐人手机
  onReferrerPhoneInput(e) {
    this.setData({
      'formData.referrerPhone': e.detail.value
    }, () => {
      this.updateCanSubmit()
    })
  },

  // 输入从业经验
  onExperienceInput(e) {
    this.setData({
      'formData.experience': e.detail.value
    })
  },

  // 重置表单
  resetForm() {
    wx.showModal({
      title: '提示',
      content: '确定要清空所有已填内容吗？',
      success: (res) => {
        if (res.confirm) {
          this.setData({
            formData: {
              name: '',
              gender: '',
              phone: '',
              identityIndex: -1,
              identity: '',
              identityOther: '',
              referrerName: '张经理',
              referrerPhone: '13800138000',
              relationship: '',
              experience: ''
            }
          }, () => {
            this.updateCanSubmit()
          })
        }
      }
    })
  },

  // 验证表单
  validateForm() {
    const { name, phone, identityIndex, identity, identityOther, referrerName, referrerPhone, relationship } = this.data.formData

    // 验证姓名
    if (!name || name.length < 2 || name.length > 20) {
      wx.showToast({
        title: '请输入2-20字符的真实姓名',
        icon: 'none'
      })
      return false
    }

    // 验证手机号
    const phoneReg = /^1[3-9]\d{9}$/
    if (!phoneReg.test(phone)) {
      wx.showToast({
        title: '请输入正确的手机号',
        icon: 'none'
      })
      return false
    }

    // 验证社会身份
    if (identityIndex === -1 || !identity) {
      wx.showToast({
        title: '请选择社会身份',
        icon: 'none'
      })
      return false
    }

    // 如果选择了"其他"，必须填写说明
    if (identityIndex === 4 && !identityOther.trim()) {
      wx.showToast({
        title: '请补充说明您的身份',
        icon: 'none'
      })
      return false
    }

    // 验证推荐人信息
    if (!referrerName.trim()) {
      wx.showToast({
        title: '请填写推荐人姓名',
        icon: 'none'
      })
      return false
    }

    if (!phoneReg.test(referrerPhone)) {
      wx.showToast({
        title: '请输入正确的推荐人手机号',
        icon: 'none'
      })
      return false
    }

    // 验证与您的关系
    if (!relationship || !relationship.trim()) {
      wx.showToast({
        title: '请输入与推荐人的关系',
        icon: 'none'
      })
      return false
    }

    return true
  },

  // 提交申请
  handleSubmit() {
    if (this.data.submitting) {
      return
    }

    if (!this.validateForm()) {
      return
    }

    this.setData({
      submitting: true
    })

    wx.showLoading({
      title: '提交中...',
      mask: true
    })

    // 模拟提交
    setTimeout(() => {
      wx.hideLoading()
      this.setData({
        submitting: false
      })

      wx.showModal({
        title: '提交成功',
        content: '申请已提交，审核结果将在1-3个工作日内通过短信/小程序通知',
        showCancel: false,
        success: (res) => {
          if (res.confirm) {
            // 跳转到我的分销商模块
            wx.switchTab({
              url: '/pages/mine/mine',
              fail: () => {
                wx.navigateBack()
              }
            })
          }
        }
      })
    }, 1500)

    // 实际项目中调用API提交
    // wx.request({
    //   url: 'your-api-url',
    //   method: 'POST',
    //   data: this.data.formData,
    //   success: (res) => { ... }
    // })
  },

  // 更新是否可以提交的状态
  updateCanSubmit() {
    const { name, phone, identityIndex, referrerName, referrerPhone, relationship } = this.data.formData
    const canSubmit = name && phone && identityIndex !== -1 && referrerName && referrerPhone && relationship && !this.data.submitting
    this.setData({ canSubmit })
  }
})
