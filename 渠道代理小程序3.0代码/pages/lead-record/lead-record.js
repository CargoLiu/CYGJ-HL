// pages/lead-record/lead-record.js
Page({
  data: { leadList: [] },
  onLoad() {
    this.setData({
      leadList: [
        { id: 1, companyName: '上海AA物流', contact: '张经理', phone: '138****8888', submitTime: '2023-11-28', status: 'dealing', statusText: '跟进中' },
        { id: 2, companyName: '北京BB贸易', contact: '李总', phone: '139****9999', submitTime: '2023-11-25', status: 'signed', statusText: '已成交' }
      ]
    })
  }
})
