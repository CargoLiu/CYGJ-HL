// pages/download-center/download-center.js
Page({
  data: {
    // 下载文件配置（实际项目中应该从后端API获取）
    downloadFiles: {
      company: {
        name: '公司资料',
        url: 'https://example.com/files/company-profile.pdf',
        filename: '漕邦国际物流-公司资料.pdf',
        size: '5.2 MB'
      },
      logistics: {
        name: '物流渠道手册',
        url: 'https://example.com/files/logistics-manual.pdf',
        filename: '物流渠道手册.pdf',
        size: '8.5 MB'
      },
      compliance: {
        name: '外贸合规指南',
        url: 'https://example.com/files/compliance-guide.pdf',
        filename: '外贸合规指南.pdf',
        size: '3.8 MB'
      },
      video: {
        name: '线上培训视频',
        url: 'https://example.com/files/training-video.mp4',
        filename: '线上培训视频.mp4',
        size: '125 MB'
      }
    }
  },

  onLoad(options) {
    // 页面加载
  },

  // 下载文件
  downloadFile(e) {
    const type = e.currentTarget.dataset.type
    const fileInfo = this.data.downloadFiles[type]
    
    if (!fileInfo) {
      wx.showToast({
        title: '文件不存在',
        icon: 'none'
      })
      return
    }

    // 显示下载确认
    wx.showModal({
      title: '下载文件',
      content: `确认下载《${fileInfo.name}》？\n\n文件大小：${fileInfo.size}\n文件将保存到相册或文件管理器中`,
      confirmText: '确认下载',
      success: (res) => {
        if (res.confirm) {
          this.startDownload(fileInfo)
        }
      }
    })
  },

  // 开始下载
  startDownload(fileInfo) {
    wx.showLoading({
      title: '下载中...',
      mask: true
    })

    // 实际项目中应该使用真实的文件URL
    // 这里模拟下载过程
    wx.downloadFile({
      url: fileInfo.url,
      success: (res) => {
        wx.hideLoading()
        
        if (res.statusCode === 200) {
          // 判断文件类型
          const tempFilePath = res.tempFilePath
          const fileExtension = fileInfo.filename.split('.').pop().toLowerCase()
          
          if (fileExtension === 'pdf' || fileExtension === 'doc' || fileExtension === 'docx') {
            // 文档类型，打开文档
            wx.openDocument({
              filePath: tempFilePath,
              fileType: fileExtension,
              success: () => {
                wx.showToast({
                  title: '下载成功',
                  icon: 'success'
                })
              },
              fail: (err) => {
                console.error('打开文档失败:', err)
                wx.showToast({
                  title: '打开文件失败',
                  icon: 'none'
                })
              }
            })
          } else if (fileExtension === 'mp4' || fileExtension === 'avi') {
            // 视频类型，保存到相册或打开
            wx.saveVideoToPhotosAlbum({
              filePath: tempFilePath,
              success: () => {
                wx.showToast({
                  title: '已保存到相册',
                  icon: 'success'
                })
              },
              fail: (err) => {
                console.error('保存视频失败:', err)
                wx.showToast({
                  title: '保存失败',
                  icon: 'none'
                })
              }
            })
          } else {
            wx.showToast({
              title: '下载成功',
              icon: 'success'
            })
          }
        } else {
          wx.showToast({
            title: '下载失败',
            icon: 'none'
          })
        }
      },
      fail: (err) => {
        wx.hideLoading()
        console.error('下载失败:', err)
        
        // 模拟下载（实际项目中删除这部分）
        wx.showModal({
          title: '提示',
          content: '当前为演示模式，实际使用时需配置真实的文件下载地址。\n\n请联系管理员上传资料文件。',
          showCancel: false
        })
      }
    })
  }
})
