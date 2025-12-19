Page({
  data: {
    phone: '',
    password: '',
    showPassword: false,
    agreed: false,
    rememberPassword: false,
    // 忘记密码相关
    showForgetModal: false,
    forgetPhone: '',
    forgetCode: '',
    forgetNewPassword: '',
    forgetConfirmPassword: '',
    forgetCodeCountdown: 0
  },

  onLoad(options) {
    console.log('登录页面加载');
    // 尝试加载记住的密码
    this.loadRememberedPassword();
  },

  // 加载记住的密码
  loadRememberedPassword() {
    try {
      const rememberedPhone = wx.getStorageSync('rememberedPhone');
      const rememberedPassword = wx.getStorageSync('rememberedPassword');
      if (rememberedPhone && rememberedPassword) {
        this.setData({
          phone: rememberedPhone,
          password: rememberedPassword,
          rememberPassword: true
        });
      }
    } catch (e) {
      console.error('加载记住的密码失败:', e);
    }
  },

  // 手机号输入
  onPhoneInput(e) {
    const phone = e.detail.value;
    this.setData({
      phone
    });
  },

  // 密码输入
  onPasswordInput(e) {
    this.setData({
      password: e.detail.value
    });
  },

  // 切换密码显示
  togglePassword() {
    this.setData({
      showPassword: !this.data.showPassword
    });
  },

  // 记住密码勾选变化
  onRememberChange(e) {
    this.setData({
      rememberPassword: e.detail.value.length > 0
    });
  },

  // 协议勾选变化
  onAgreementChange(e) {
    this.setData({
      agreed: e.detail.value.length > 0
    });
  },

  // 验证手机号
  validatePhone(phone) {
    const reg = /^1[3-9]\d{9}$/;
    return reg.test(phone);
  },

  // 处理登录
  handleLogin() {
    const { phone, password, agreed } = this.data;

    // 验证手机号
    if (!this.validatePhone(phone)) {
      wx.showToast({
        title: '请输入正确的手机号',
        icon: 'none'
      });
      return;
    }

    // 密码验证
    if (!password || password.length < 6) {
      wx.showToast({
        title: '请输入至少6位密码',
        icon: 'none'
      });
      return;
    }

    // 验证协议勾选
    if (!agreed) {
      wx.showToast({
        title: '请先同意用户协议和隐私协议',
        icon: 'none'
      });
      return;
    }

    // 显示加载
    wx.showLoading({
      title: '登录中...',
      mask: true
    });

    // 模拟登录
    setTimeout(() => {
      wx.hideLoading();
      
      // 登录成功
      wx.showToast({
        title: '登录成功',
        icon: 'success'
      });

      // 保存登录状态
      wx.setStorageSync('isLoggedIn', true);
      wx.setStorageSync('phone', phone);

      // 设置全局用户信息
      const app = getApp();
      app.globalData.userInfo = {
        phone: phone,
        name: '渠道合伙人',
        nickname: '渠道合伙人',
        avatar: '/images/touxiang.png',
        level: '高级代理',
        commission: '0.00',
        customers: 0,
        joinTime: '2024-01-01',
        superior: '张经理',
        role: 'promoter'
      };

      // 处理记住密码
      if (this.data.rememberPassword) {
        // 记住密码
        wx.setStorageSync('rememberedPhone', phone);
        wx.setStorageSync('rememberedPassword', password);
      } else {
        // 清除记住的密码
        wx.removeStorageSync('rememberedPhone');
        wx.removeStorageSync('rememberedPassword');
      }

      // 跳转到首页
      setTimeout(() => {
        wx.switchTab({
          url: '/pages/index/index'
        });
      }, 1500);
    }, 1500);

    // TODO: 实际项目中应该调用后端API登录
    // wx.request({
    //   url: 'your-api-url/login',
    //   method: 'POST',
    //   data: { phone, password },
    //   success: (res) => {
    //     if (res.data.success) {
    //       // 保存token和用户信息
    //       wx.setStorageSync('token', res.data.token);
    //       wx.setStorageSync('userInfo', res.data.userInfo);
    //       
    //       wx.showToast({
    //         title: '登录成功',
    //         icon: 'success'
    //       });
    //       
    //       setTimeout(() => {
    //         wx.switchTab({
    //           url: '/pages/index/index'
    //         });
    //       }, 1500);
    //     }
    //   }
    // });
  },

  // 查看用户协议
  viewAgreement(e) {
    e.stopPropagation();
    wx.showToast({
      title: '查看用户协议',
      icon: 'none'
    });
    // TODO: 跳转到协议页面
    // wx.navigateTo({
    //   url: '/pages/agreement/agreement'
    // });
  },

  // 查看隐私政策
  viewPrivacy(e) {
    e.stopPropagation();
    wx.showToast({
      title: '查看隐私协议',
      icon: 'none'
    });
    // TODO: 跳转到隐私政策页面
    // wx.navigateTo({
    //   url: '/pages/privacy/privacy'
    // });
  },

  // 返回加盟界面
  goBack() {
    wx.navigateBack({
      delta: 1
    });
  },

  // 显示忘记密码弹窗
  showForgetPassword() {
    this.setData({
      showForgetModal: true,
      forgetPhone: '',
      forgetCode: '',
      forgetNewPassword: '',
      forgetConfirmPassword: '',
      forgetCodeCountdown: 0
    });
  },

  // 关闭忘记密码弹窗
  closeForgetModal() {
    this.setData({
      showForgetModal: false
    });
  },

  // 阻止冒泡
  preventClose() {},

  // 忘记密码-手机号输入
  onForgetPhoneInput(e) {
    this.setData({
      forgetPhone: e.detail.value
    });
  },

  // 忘记密码-验证码输入
  onForgetCodeInput(e) {
    this.setData({
      forgetCode: e.detail.value
    });
  },

  // 忘记密码-新密码输入
  onForgetNewPasswordInput(e) {
    this.setData({
      forgetNewPassword: e.detail.value
    });
  },

  // 忘记密码-确认密码输入
  onForgetConfirmPasswordInput(e) {
    this.setData({
      forgetConfirmPassword: e.detail.value
    });
  },

  // 发送忘记密码验证码
  sendForgetCode() {
    if (this.data.forgetCodeCountdown > 0) return;
    
    const phone = this.data.forgetPhone;
    if (!this.validatePhone(phone)) {
      wx.showToast({
        title: '请输入正确的手机号',
        icon: 'none'
      });
      return;
    }

    // 模拟发送验证码
    wx.showToast({
      title: '验证码已发送',
      icon: 'success'
    });

    // 开始倒计时
    this.setData({ forgetCodeCountdown: 60 });
    this.forgetCodeTimer = setInterval(() => {
      if (this.data.forgetCodeCountdown <= 1) {
        clearInterval(this.forgetCodeTimer);
        this.setData({ forgetCodeCountdown: 0 });
      } else {
        this.setData({ forgetCodeCountdown: this.data.forgetCodeCountdown - 1 });
      }
    }, 1000);
  },

  // 确认重置密码
  confirmResetPassword() {
    const { forgetPhone, forgetCode, forgetNewPassword, forgetConfirmPassword } = this.data;

    // 验证手机号
    if (!this.validatePhone(forgetPhone)) {
      wx.showToast({
        title: '请输入正确的手机号',
        icon: 'none'
      });
      return;
    }

    // 验证验证码
    if (!forgetCode || forgetCode.length !== 6) {
      wx.showToast({
        title: '请输入6位验证码',
        icon: 'none'
      });
      return;
    }

    // 验证新密码
    if (!forgetNewPassword || forgetNewPassword.length < 6 || forgetNewPassword.length > 20) {
      wx.showToast({
        title: '密码长度需为6-20位',
        icon: 'none'
      });
      return;
    }

    // 验证确认密码
    if (forgetNewPassword !== forgetConfirmPassword) {
      wx.showToast({
        title: '两次密码输入不一致',
        icon: 'none'
      });
      return;
    }

    // 模拟重置密码
    wx.showLoading({
      title: '重置中...',
      mask: true
    });

    setTimeout(() => {
      wx.hideLoading();
      wx.showToast({
        title: '密码重置成功',
        icon: 'success'
      });
      this.closeForgetModal();
    }, 1500);
  }
});
