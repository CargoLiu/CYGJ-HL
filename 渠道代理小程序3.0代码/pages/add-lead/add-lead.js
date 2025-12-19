// pages/add-lead/add-lead.js
Page({
  data: {
    isEdit: false,
    editId: null,
    submitting: false,
    canSubmit: false,
    form: {
      customerName: '',
      address: '',
      manager: '',
      roleIndex: null,
      role: '',
      phone: '',
      logisticsIndex: null,
      logisticsType: '',
      remark: '',
      relationship: ''
    },
    // 企业角色选项
    roleOptions: ['老板', '部门经理', '业务担当', '其他'],
    // 物流需求选项
    logisticsOptions: ['外贸', '化工', '全部'],
    // 外贸物流需求选项
    foreignTradeOptions: [
      { label: '国际海运', value: 'international_shipping', checked: false },
      { label: '国际空运', value: 'international_air', checked: false },
      { label: '内陆运输', value: 'inland_transport', checked: false },
      { label: '外贸财税辅导', value: 'trade_tax_service', checked: false }
    ],
    // 化工物流需求选项
    chemicalOptions: [
      { label: '国际海运', value: 'chemical_shipping', checked: false },
      { label: '内陆运输', value: 'chemical_inland', checked: false },
      { label: 'ISO TANK 柜租用', value: 'iso_tank', checked: false }
    ]
  },

  onLoad(options) {
    // 设置导航栏标题
    wx.setNavigationBarTitle({
      title: '客户准入申请'
    })

    // 如果是编辑模式，加载数据
    if (options.id && options.isEdit === 'true') {
      const leadId = parseInt(options.id) || options.id // 支持字符串和数字ID
      this.setData({
        isEdit: true,
        editId: leadId
      })
      this.loadLeadData(leadId)
    }
  },

  // 加载线索数据（用于编辑）
  loadLeadData(leadId) {
    try {
      const submittedLeads = wx.getStorageSync('submittedLeads') || []
      const leadData = submittedLeads.find(lead => lead.id == leadId)
      
      if (leadData) {
        console.log('加载线索数据:', leadData)
        this.fillFormData(leadData)
      } else {
        wx.showToast({
          title: '未找到客户数据',
          icon: 'none'
        })
      }
    } catch (e) {
      console.error('加载线索数据失败:', e)
      wx.showToast({
        title: '加载失败',
        icon: 'none'
      })
    }
  },

  // 填充表单数据
  fillFormData(data) {
    const form = {
      customerName: data.customerName || '',
      address: data.address || '',
      manager: data.manager || '',
      phone: data.phone || '',
      remark: data.remark || '',
      relationship: data.relationship || ''
    }
    
    // 设置企业角色
    if (data.role) {
      const roleIndex = this.data.roleOptions.findIndex(item => item === data.role)
      form.roleIndex = roleIndex >= 0 ? roleIndex : null
      form.role = data.role
    }
    
    // 设置物流需求
    if (data.logisticsType) {
      const logisticsIndex = this.data.logisticsOptions.findIndex(item => item === data.logisticsType)
      form.logisticsIndex = logisticsIndex >= 0 ? logisticsIndex : null
      form.logisticsType = data.logisticsType
    }
    
    this.setData({ form })
    
    // 设置外贸物流需求
    if (data.foreignTradeNeeds && data.foreignTradeNeeds.length > 0) {
      const updatedForeignTrade = this.data.foreignTradeOptions.map(option => ({
        ...option,
        checked: data.foreignTradeNeeds.includes(option.label)
      }))
      this.setData({ foreignTradeOptions: updatedForeignTrade })
    }
    
    // 设置化工物流需求
    if (data.chemicalNeeds && data.chemicalNeeds.length > 0) {
      const updatedChemical = this.data.chemicalOptions.map(option => ({
        ...option,
        checked: data.chemicalNeeds.includes(option.label)
      }))
      this.setData({ chemicalOptions: updatedChemical })
    }
  },

  // 输入框变化
  onInput(e) {
    const field = e.currentTarget.dataset.field
    this.setData({
      [`form.${field}`]: e.detail.value
    }, () => {
      this.updateCanSubmit()
    })
  },

  // 企业角色选择
  onRoleChange(e) {
    const index = e.detail.value
    this.setData({
      'form.roleIndex': index,
      'form.role': this.data.roleOptions[index]
    }, () => {
      this.updateCanSubmit()
    })
  },

  // 物流需求选择
  onLogisticsChange(e) {
    const index = e.detail.value
    const logisticsType = this.data.logisticsOptions[index]
    this.setData({
      'form.logisticsIndex': index,
      'form.logisticsType': logisticsType
    }, () => {
      this.updateCanSubmit()
    })
    
    // 重置勾选项
    if (logisticsType !== '全部') {
      if (logisticsType === '外贸') {
        this.resetChemicalOptions()
      } else if (logisticsType === '化工') {
        this.resetForeignTradeOptions()
      }
    }
  },

  // 外贸物流需求勾选
  onForeignTradeCheck(e) {
    const value = e.currentTarget.dataset.value
    const options = this.data.foreignTradeOptions
    const index = options.findIndex(item => item.value === value)
    if (index !== -1) {
      options[index].checked = !options[index].checked
      this.setData({
        foreignTradeOptions: options
      })
    }
  },

  // 化工物流需求勾选
  onChemicalCheck(e) {
    const value = e.currentTarget.dataset.value
    const options = this.data.chemicalOptions
    const index = options.findIndex(item => item.value === value)
    if (index !== -1) {
      options[index].checked = !options[index].checked
      this.setData({
        chemicalOptions: options
      })
    }
  },

  // 重置外贸物流选项
  resetForeignTradeOptions() {
    const options = this.data.foreignTradeOptions.map(item => ({
      ...item,
      checked: false
    }))
    this.setData({
      foreignTradeOptions: options
    })
  },

  // 重置化工物流选项
  resetChemicalOptions() {
    const options = this.data.chemicalOptions.map(item => ({
      ...item,
      checked: false
    }))
    this.setData({
      chemicalOptions: options
    })
  },

  // 验证手机号
  validatePhone(phone) {
    return /^1[3-9]\d{9}$/.test(phone)
  },

  // 更新是否可以提交的状态
  updateCanSubmit() {
    const { customerName, address, manager, roleIndex, phone, logisticsIndex, relationship } = this.data.form
    const canSubmit = customerName && address && manager && roleIndex !== null && phone && logisticsIndex !== null && relationship && !this.data.submitting
    this.setData({ canSubmit })
  },

  // 重置表单
  resetForm() {
    wx.showModal({
      title: '提示',
      content: '确定要清空所有已填内容吗？',
      success: (res) => {
        if (res.confirm) {
          // 重置表单数据
          this.setData({
            form: {
              customerName: '',
              address: '',
              manager: '',
              roleIndex: null,
              role: '',
              phone: '',
              logisticsIndex: null,
              logisticsType: '',
              remark: '',
              relationship: ''
            },
            foreignTradeOptions: this.data.foreignTradeOptions.map(item => ({
              ...item,
              checked: false
            })),
            chemicalOptions: this.data.chemicalOptions.map(item => ({
              ...item,
              checked: false
            }))
          }, () => {
            this.updateCanSubmit()
          })
        }
      }
    })
  },

  // 提交表单
  submit() {
    if (this.data.submitting) {
      return
    }
    const { customerName, address, manager, roleIndex, phone, logisticsIndex, relationship } = this.data.form

    // 验证必填项
    if (!customerName || !customerName.trim()) {
      wx.showToast({ title: '请输入客户名称', icon: 'none' })
      return
    }

    if (!address || !address.trim()) {
      wx.showToast({ title: '请输入地址', icon: 'none' })
      return
    }

    if (!manager || !manager.trim()) {
      wx.showToast({ title: '请输入负责人', icon: 'none' })
      return
    }

    if (roleIndex === null) {
      wx.showToast({ title: '请选择企业角色', icon: 'none' })
      return
    }

    if (!phone || !phone.trim()) {
      wx.showToast({ title: '请输入电话', icon: 'none' })
      return
    }

    if (!this.validatePhone(phone)) {
      wx.showToast({ title: '请输入正确的手机号', icon: 'none' })
      return
    }

    if (logisticsIndex === null) {
      wx.showToast({ title: '请选择物流需求', icon: 'none' })
      return
    }

    if (!relationship || !relationship.trim()) {
      wx.showToast({ title: '请输入与负责人的关系', icon: 'none' })
      return
    }

    // 收集勾选的物流需求
    const selectedForeignTrade = this.data.foreignTradeOptions
      .filter(item => item.checked)
      .map(item => item.label)
    
    const selectedChemical = this.data.chemicalOptions
      .filter(item => item.checked)
      .map(item => item.label)

    // 准备提交数据
    const submitData = {
      id: this.data.isEdit ? this.data.editId : Date.now(), // 编辑模式使用原ID，新增模式使用时间戳
      customerName: customerName.trim(),
      address: address.trim(),
      manager: manager.trim(),
      role: this.data.form.role,
      phone: phone.trim(),
      logisticsType: this.data.form.logisticsType,
      foreignTradeNeeds: selectedForeignTrade,
      chemicalNeeds: selectedChemical,
      remark: this.data.form.remark.trim() || '无',
      relationship: relationship.trim(),
      submitTime: new Date().toLocaleString('zh-CN', { 
        year: 'numeric',
        month: '2-digit', 
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      })
    }

    console.log('提交的客户线索数据：', submitData)

    this.setData({
      submitting: true
    })

    // 显示加载
    wx.showLoading({ title: this.data.isEdit ? '更新中...' : '提交中...', mask: true })

    // 保存到本地存储
    try {
      const existingLeads = wx.getStorageSync('submittedLeads') || []
      
      if (this.data.isEdit) {
        // 编辑模式：更新现有数据
        const index = existingLeads.findIndex(lead => lead.id === this.data.editId)
        if (index >= 0) {
          existingLeads[index] = submitData
          console.log('线索已更新到本地存储')
        } else {
          console.error('未找到要更新的线索')
        }
      } else {
        // 新增模式：添加到数组开头
        existingLeads.unshift(submitData)
        console.log('线索已保存到本地存储')
      }
      
      wx.setStorageSync('submittedLeads', existingLeads)
    } catch (e) {
      console.error('保存线索失败：', e)
    }

    // 模拟提交
    setTimeout(() => {
      wx.hideLoading()
      this.setData({
        submitting: false
      })
      wx.showModal({
        title: this.data.isEdit ? '更新成功' : '提交成功',
        content: this.data.isEdit ? '客户信息已更新' : '客户信息已提交，可在"查询-客户查询-待分配销售"中查看',
        showCancel: false,
        confirmText: '知道了',
        success: () => {
          wx.navigateBack()
        }
      })
    }, 1000)
  }
})
