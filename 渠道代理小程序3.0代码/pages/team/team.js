// pages/team/team.js
const app = getApp()

Page({
  data: {
    memberList: [],
    allMemberList: [], // 存储所有成员数据
    currentPage: 1,    // 当前页码
    pageSize: 3,       // 每页显示数量
    totalPages: 1,     // 总页数
    inviteCode: '',
    qrcodeUrl: '',
    teamStats: {
      totalMembers: 0,
      totalRevenue: 0,
      monthlyRevenue: 0
    }
  },

  onLoad() {
    this.loadData()
  },

  loadData() {
    const inviteCode = app.globalData.userInfo?.inviteCode || 'CYT888'
    
    // 生成动态二维码URL，包含邀请码
    const qrcodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=https://example.com/invite?code=${inviteCode}`
    
    // 模拟更多团队成员数据（用于测试分页）
    const allMemberList = [
      { 
        id: 1, 
        name: '李明', 
        role: '高级分销员',
        avatar: '/images/avatar/avatar1.png', 
        joinTime: '2023-10-15', 
        monthlyPerformance: 15000, 
        totalRevenue: 2250 
      },
      { 
        id: 2, 
        name: '王芳', 
        role: '中级分销员',
        avatar: '/images/avatar/avatar2.png', 
        joinTime: '2023-09-20', 
        monthlyPerformance: 12000, 
        totalRevenue: 1800 
      },
      { 
        id: 3, 
        name: '张伟', 
        role: '初级分销员',
        avatar: '/images/avatar/avatar3.png', 
        joinTime: '2023-11-05', 
        monthlyPerformance: 8000, 
        totalRevenue: 1200 
      },
      { 
        id: 4, 
        name: '刘敏', 
        role: '初级分销员',
        avatar: '/images/avatar/avatar4.png', 
        joinTime: '2023-11-12', 
        monthlyPerformance: 6500, 
        totalRevenue: 950 
      },
      { 
        id: 5, 
        name: '陈华', 
        role: '见习分销员',
        avatar: '/images/avatar/avatar5.png', 
        joinTime: '2023-11-20', 
        monthlyPerformance: 4200, 
        totalRevenue: 450 
      },
      { 
        id: 6, 
        name: '赵伟', 
        role: '见习分销员',
        avatar: '/images/avatar/avatar6.png', 
        joinTime: '2023-11-25', 
        monthlyPerformance: 3800, 
        totalRevenue: 320 
      },
      { 
        id: 7, 
        name: '孙丽', 
        role: '见习分销员',
        avatar: '/images/avatar/avatar7.png', 
        joinTime: '2023-12-01', 
        monthlyPerformance: 2600, 
        totalRevenue: 180 
      }
    ]
    
    const totalPages = Math.ceil(allMemberList.length / this.data.pageSize)
    
    this.setData({
      inviteCode,
      qrcodeUrl,
      allMemberList,
      totalPages,
      teamStats: {
        totalMembers: allMemberList.length,
        totalRevenue: 10150,
        monthlyRevenue: 2790
      }
    })
    
    // 加载第一页数据
    this.loadPageData()
  },

  // 加载当前页数据
  loadPageData() {
    const { allMemberList, currentPage, pageSize } = this.data
    const startIndex = (currentPage - 1) * pageSize
    const endIndex = startIndex + pageSize
    const memberList = allMemberList.slice(startIndex, endIndex)
    
    this.setData({
      memberList
    })
  },

  // 上一页
  prevPage() {
    if (this.data.currentPage > 1) {
      this.setData({
        currentPage: this.data.currentPage - 1
      })
      this.loadPageData()
    }
  },

  // 下一页
  nextPage() {
    if (this.data.currentPage < this.data.totalPages) {
      this.setData({
        currentPage: this.data.currentPage + 1
      })
      this.loadPageData()
    }
  },

  // 编辑团队成员信息
  editMemberInfo(e) {
    const memberId = e.currentTarget.dataset.id
    const member = this.data.allMemberList.find(item => item.id === memberId)
    
    if (member) {
      wx.showModal({
        title: '团队成员信息',
        content: `姓名：${member.name}\n角色：${member.role}\n加入时间：${member.joinTime}\n月度业绩：¥${member.monthlyPerformance}\n累计收益：¥${member.totalRevenue}`,
        showCancel: true,
        cancelText: '关闭',
        confirmText: '编辑',
        success: (res) => {
          if (res.confirm) {
            // 跳转到成员信息编辑页面
            wx.navigateTo({
              url: `/pages/member-edit/member-edit?id=${memberId}`
            })
          }
        }
      })
    }
  },

  onShareAppMessage() {
    return {
      title: '邀请您成为团队成员',
      path: `/pages/index/index?inviteCode=${this.data.inviteCode}`
    }
  }
})
