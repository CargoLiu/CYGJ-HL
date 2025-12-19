// utils/request.js - 网络请求工具类
const app = getApp()

/**
 * 封装wx.request
 * @param {Object} options 请求配置
 */
function request(options) {
  return new Promise((resolve, reject) => {
    const {
      url,
      data = {},
      method = 'GET',
      header = {}
    } = options

    // 构建完整URL
    const fullUrl = url.startsWith('http') ? url : `${app.globalData.apiUrl}${url}`

    // 添加token到header
    if (app.globalData.token) {
      header['Authorization'] = `Bearer ${app.globalData.token}`
    }

    wx.request({
      url: fullUrl,
      data,
      method,
      header,
      success: (res) => {
        const { statusCode, data } = res
        
        // 请求成功
        if (statusCode === 200) {
          // 业务成功
          if (data.code === 200) {
            resolve(data)
          } else {
            // 业务失败
            wx.showToast({
              title: data.message || '请求失败',
              icon: 'none'
            })
            reject(data)
          }
        } else if (statusCode === 401) {
          // 未授权，清除token
          app.globalData.token = ''
          wx.removeStorageSync('token')
          wx.showToast({
            title: '请先登录',
            icon: 'none'
          })
          // 跳转到登录页
          setTimeout(() => {
            wx.switchTab({
              url: '/pages/mine/mine'
            })
          }, 1500)
          reject(res)
        } else {
          // 其他错误
          wx.showToast({
            title: '网络请求失败',
            icon: 'none'
          })
          reject(res)
        }
      },
      fail: (err) => {
        wx.showToast({
          title: '网络连接失败',
          icon: 'none'
        })
        reject(err)
      }
    })
  })
}

/**
 * GET请求
 */
function get(url, data = {}) {
  return request({
    url,
    data,
    method: 'GET'
  })
}

/**
 * POST请求
 */
function post(url, data = {}) {
  return request({
    url,
    data,
    method: 'POST'
  })
}

/**
 * PUT请求
 */
function put(url, data = {}) {
  return request({
    url,
    data,
    method: 'PUT'
  })
}

/**
 * DELETE请求
 */
function del(url, data = {}) {
  return request({
    url,
    data,
    method: 'DELETE'
  })
}

module.exports = {
  request,
  get,
  post,
  put,
  del
}
