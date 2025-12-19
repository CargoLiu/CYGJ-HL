// pages/faq/faq.js - 常见问题
Page({
  data: {
    activeCategory: 0, // 当前激活的分类
    expandedIndex: -1, // 当前展开的问题索引
    categories: [
      {
        id: 0,
        name: '基础准入',
        icon: '📋',
        questions: [
          {
            question: '成为漕邦渠道合伙人需要什么条件？',
            answer: '解决方案待定'
          },
          {
            question: '提交准入申请后，审核需要多久？审核不通过怎么办？',
            answer: '解决方案待定'
          },
          {
            question: '不同社会身份（如物流业务员 / 财税公司）的合伙人权益有区别吗？',
            answer: '解决方案待定'
          },
          {
            question: '合伙人申请需要缴纳加盟费 / 保证金吗？',
            answer: '解决方案待定'
          },
          {
            question: '个人和企业都能成为渠道合伙人吗？',
            answer: '解决方案待定'
          }
        ]
      },
      {
        id: 1,
        name: '操作流程',
        icon: '⚙️',
        questions: [
          {
            question: '如何提交客户准入信息？客户审核通过的标准是什么？',
            answer: '解决方案待定'
          },
          {
            question: '分销商准入申请和合伙人准入有什么区别？我能发展分销商吗？',
            answer: '解决方案待定'
          },
          {
            question: '小程序里的 "快速查价" 结果是最终报价吗？实际报价以什么为准？',
            answer: '解决方案待定'
          },
          {
            question: '客户订单状态显示 "异常"，该怎么处理？',
            answer: '解决方案待定'
          },
          {
            question: '忘记小程序登录密码 / 手机号换了，怎么修改？',
            answer: '解决方案待定'
          },
          {
            question: '如何下载业务工具包？工具包包含哪些资料？',
            answer: '解决方案待定'
          }
        ]
      },
      {
        id: 2,
        name: '收益规则',
        icon: '💰',
        questions: [
          {
            question: '渠道合伙人的居间费比例是多少？不同物流业务（海运 / 空运）比例一样吗？',
            answer: '解决方案待定'
          },
          {
            question: '居间费的结算周期是多久？',
            answer: '解决方案待定'
          },
          {
            question: '收益显示 "待结算" 是什么意思？哪些情况会影响结算？',
            answer: '解决方案待定'
          },
          {
            question: '发展分销商后，能获得多少分成？分成和居间费可以叠加吗？',
            answer: '解决方案待定'
          },
          {
            question: '居间费的计税方式是什么？发票如何申请？',
            answer: '解决方案待定'
          },
          {
            question: '累计收益包含未结算金额吗？收益明细可以导出吗？',
            answer: '解决方案待定'
          }
        ]
      },
      {
        id: 3,
        name: '业务合作',
        icon: '🤝',
        questions: [
          {
            question: '合伙人需要承担客户的物流服务责任吗？',
            answer: '解决方案待定'
          },
          {
            question: '漕邦会为合伙人提供客户开发培训吗？培训频率是多少？',
            answer: '解决方案待定'
          },
          {
            question: '合伙人的客户资源会被平台共享吗？如何保障客户隐私？',
            answer: '解决方案待定'
          },
          {
            question: '合作期间，合伙人能同时代理其他物流公司的业务吗？',
            answer: '解决方案待定'
          },
          {
            question: '渠道合伙人的合作期限是多久？如何续约 / 退出？',
            answer: '解决方案待定'
          },
          {
            question: '客户投诉物流服务，会影响合伙人的收益吗？',
            answer: '解决方案待定'
          }
        ]
      },
      {
        id: 4,
        name: '通用支持',
        icon: '💡',
        questions: [
          {
            question: '小程序使用过程中卡顿 / 报错，该怎么解决？',
            answer: '解决方案待定'
          },
          {
            question: '除了小程序客服，还有其他咨询渠道吗？',
            answer: '解决方案待定'
          },
          {
            question: '漕邦的物流业务覆盖哪些国家 / 地区？特殊货物（如危险品）能承接吗？',
            answer: '解决方案待定'
          },
          {
            question: '合作协议里的 "3 年回报周期" 具体怎么理解？',
            answer: '解决方案待定'
          }
        ]
      }
    ]
  },

  /**
   * 切换分类
   */
  switchCategory(e) {
    const categoryId = e.currentTarget.dataset.id;
    this.setData({
      activeCategory: categoryId,
      expandedIndex: -1 // 切换分类时收起所有问题
    });
  },

  /**
   * 展开/收起问题
   */
  toggleQuestion(e) {
    const index = e.currentTarget.dataset.index;
    this.setData({
      expandedIndex: this.data.expandedIndex === index ? -1 : index
    });
  },

  /**
   * 联系客服
   */
  contactService() {
    wx.showModal({
      title: '联系客服',
      content: '客服电话：13800138000\n工作时间：8:30-17:30',
      showCancel: true,
      cancelText: '取消',
      confirmText: '拨打电话',
      success: (res) => {
        if (res.confirm) {
          wx.makePhoneCall({
            phoneNumber: '13800138000'
          });
        }
      }
    });
  },

  onLoad(options) {
  },

  onReady() {
  },

  onShow() {
  }
});
