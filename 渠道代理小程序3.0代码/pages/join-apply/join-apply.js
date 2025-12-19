// pages/join-apply/join-apply.js - 渠道合伙人准入申请表逻辑
Page({
  data: {
    formData: {
      name: '',
      gender: '',
      phone: '',
      verifyCode: '',
      areaCodeIndex: 0,
      areaCode: '+86',
      identityIndex: null,
      identity: '',
      identityOther: '',
      remark: '',
      agreed: false
    },
    genderOptions: [
      { label: '男', value: 'male' },
      { label: '女', value: 'female' }
    ],
    areaCodeOptions: ['+86', '+852', '+853', '+886'],
    identityOptions: ['国际物流业务员', '有外贸客户资源的个人', '财税公司', '商协会秘书', '其他'],
    codeCountdown: 0,
    timer: null
  },

  // 姓名输入
  onNameInput(e) {
    this.setData({
      'formData.name': e.detail.value
    })
  },

  // 性别选择
  onGenderChange(e) {
    this.setData({
      'formData.gender': e.detail.value
    })
  },

  // 区号选择
  onAreaCodeChange(e) {
    const index = e.detail.value
    this.setData({
      'formData.areaCodeIndex': index,
      'formData.areaCode': this.data.areaCodeOptions[index]
    })
  },

  // 手机号输入
  onPhoneInput(e) {
    this.setData({
      'formData.phone': e.detail.value
    })
  },

  // 验证码输入
  onVerifyCodeInput(e) {
    this.setData({
      'formData.verifyCode': e.detail.value
    })
  },

  // 获取验证码
  getVerifyCode() {
    const { phone, areaCode } = this.data.formData
    
    if (!this.validatePhone(phone)) {
      wx.showToast({
        title: '请输入正确的手机号',
        icon: 'none'
      })
      return
    }

    // 模拟发送验证码
    wx.showLoading({
      title: '发送中...',
      mask: true
    })

    setTimeout(() => {
      wx.hideLoading()
      wx.showToast({
        title: '验证码已发送',
        icon: 'success'
      })

      // 开始倒计时
      this.setData({
        codeCountdown: 60
      })

      this.data.timer = setInterval(() => {
        const countdown = this.data.codeCountdown - 1
        if (countdown <= 0) {
          clearInterval(this.data.timer)
          this.setData({
            codeCountdown: 0
          })
        } else {
          this.setData({
            codeCountdown: countdown
          })
        }
      }, 1000)

      console.log(`验证码已发送至 ${areaCode} ${phone}`)
    }, 1000)
  },

  // 社会身份选择
  onIdentityChange(e) {
    const index = e.detail.value
    const identity = this.data.identityOptions[index]
    this.setData({
      'formData.identityIndex': index,
      'formData.identity': identity,
      'formData.identityOther': identity === '其他' ? this.data.formData.identityOther : ''
    })
  },

  // 其他身份补充说明
  onIdentityOtherInput(e) {
    this.setData({
      'formData.identityOther': e.detail.value
    })
  },

  // 备注输入
  onRemarkInput(e) {
    this.setData({
      'formData.remark': e.detail.value
    })
  },

  // 同意条款
  onAgreementChange(e) {
    this.setData({
      'formData.agreed': e.detail.value.length > 0
    })
  },

  // 查看协议
  viewAgreement(e) {
    const type = e.currentTarget.dataset.type
    const title = type === 'cooperation' ? '漕邦渠道合伙人合作协议' : '隐私政策'
    
    wx.showModal({
      title: title,
      content: '协议内容将在此显示...',
      showCancel: false
    })
  },

  // 验证手机号
  validatePhone(phone) {
    const reg = /^1[3-9]\d{9}$/
    return reg.test(phone)
  },

  // 提交申请
  handleSubmit() {
    const { name, gender, phone, verifyCode, areaCode, identityIndex, identity, identityOther, remark, agreed } = this.data.formData

    // 验证必填项
    if (!name || !name.trim()) {
      wx.showToast({
        title: '请输入真实姓名',
        icon: 'none'
      })
      return
    }

    if (!phone || !phone.trim()) {
      wx.showToast({
        title: '请输入手机号',
        icon: 'none'
      })
      return
    }

    if (!this.validatePhone(phone)) {
      wx.showToast({
        title: '请输入正确的手机号',
        icon: 'none'
      })
      return
    }

    if (!verifyCode || verifyCode.length !== 6) {
      wx.showToast({
        title: '请输入6位验证码',
        icon: 'none'
      })
      return
    }

    if (identityIndex === null) {
      wx.showToast({
        title: '请选择社会身份',
        icon: 'none'
      })
      return
    }

    if (identity === '其他' && (!identityOther || !identityOther.trim())) {
      wx.showToast({
        title: '请补充说明您的身份',
        icon: 'none'
      })
      return
    }

    if (!agreed) {
      wx.showToast({
        title: '请阅读并同意相关协议',
        icon: 'none'
      })
      return
    }

    // 显示加载提示
    wx.showLoading({
      title: '提交中...',
      mask: true
    })

    // 准备提交数据
    const submitData = {
      name: name.trim(),
      gender: gender || '未填写',
      phone: `${areaCode} ${phone.trim()}`,
      identity: identity === '其他' ? identityOther.trim() : identity,
      remark: remark.trim() || '无',
      submitTime: new Date().toLocaleString('zh-CN')
    }

    console.log('提交的申请数据：', submitData)

    // 模拟发送邮件到渠道经理
    // 实际项目中，这里应该调用后端API，由后端发送邮件
    wx.request({
      url: 'https://your-api-domain.com/api/join-apply', // 替换为实际的API地址
      method: 'POST',
      data: {
        ...submitData,
        managerEmail: 'lyc@chohelp.com' // 渠道经理邮箱
      },
      success: (res) => {
        wx.hideLoading()
        
        // 显示成功提示
        wx.showModal({
          title: '提交成功',
          content: '亲，漕邦渠道经理将会马上与您进行联系～',
          showCancel: false,
          confirmText: '知道了',
          success: (modalRes) => {
            if (modalRes.confirm) {
              // 返回上一页
              wx.navigateBack()
            }
          }
        })
      },
      fail: (err) => {
        console.error('提交失败（使用模拟模式）:', err)
        wx.hideLoading()
        
        // API调用失败，使用模拟模式
        // 实际开发中，应该提示用户稍后再试
        wx.showModal({
          title: '提交成功',
          content: '亲，漕邦渠道经理将会马上与您进行联系～',
          showCancel: false,
          confirmText: '知道了',
          success: (modalRes) => {
            if (modalRes.confirm) {
              // 返回上一页
              wx.navigateBack()
            }
          }
        })
        
        // 在控制台输出提交信息（模拟发送邮件）
        console.log('=== 模拟发送邮件到 lyc@chohelp.com ===')
        console.log('收件人：lyc@chohelp.com')
        console.log('主题：【渠道合伙人准入申请】新的申请待处理')
        console.log('内容：')
        console.log(`姓名：${submitData.name}`)
        console.log(`性别：${submitData.gender}`)
        console.log(`联系电话：${submitData.phone}`)
        console.log(`社会身份：${submitData.identity}`)
        console.log(`补充说明：${submitData.remark}`)
        console.log(`提交时间：${submitData.submitTime}`)
        console.log('=====================================')
      }
    })
  },

  onLoad() {
    console.log('渠道合伙人准入申请页面加载')
  },

  onUnload() {
    // 清除定时器
    if (this.data.timer) {
      clearInterval(this.data.timer)
    }
  }
})
