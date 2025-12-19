// utils/util.js - 工具函数库

/**
 * 格式化时间
 * @param {Date} date 日期对象
 * @param {String} format 格式化字符串
 */
function formatTime(date, format = 'YYYY-MM-DD HH:mm:ss') {
  if (!date) return ''
  
  if (typeof date === 'string' || typeof date === 'number') {
    date = new Date(date)
  }

  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  const hour = date.getHours()
  const minute = date.getMinutes()
  const second = date.getSeconds()

  const formatNumber = n => n < 10 ? `0${n}` : n

  return format
    .replace('YYYY', year)
    .replace('MM', formatNumber(month))
    .replace('DD', formatNumber(day))
    .replace('HH', formatNumber(hour))
    .replace('mm', formatNumber(minute))
    .replace('ss', formatNumber(second))
}

/**
 * 格式化金额
 * @param {Number} amount 金额
 * @param {Number} decimals 小数位数
 */
function formatMoney(amount, decimals = 2) {
  if (amount === undefined || amount === null) return '0.00'
  return Number(amount).toFixed(decimals)
}

/**
 * 防抖函数
 * @param {Function} func 需要防抖的函数
 * @param {Number} wait 等待时间
 */
function debounce(func, wait = 500) {
  let timer = null
  return function(...args) {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      func.apply(this, args)
    }, wait)
  }
}

/**
 * 节流函数
 * @param {Function} func 需要节流的函数
 * @param {Number} wait 等待时间
 */
function throttle(func, wait = 500) {
  let timer = null
  return function(...args) {
    if (!timer) {
      timer = setTimeout(() => {
        func.apply(this, args)
        timer = null
      }, wait)
    }
  }
}

/**
 * 深拷贝
 * @param {*} obj 需要拷贝的对象
 */
function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') return obj
  
  if (obj instanceof Date) {
    return new Date(obj.getTime())
  }
  
  if (obj instanceof Array) {
    return obj.map(item => deepClone(item))
  }
  
  if (obj instanceof Object) {
    const copy = {}
    Object.keys(obj).forEach(key => {
      copy[key] = deepClone(obj[key])
    })
    return copy
  }
}

/**
 * 获取URL参数
 * @param {String} url URL字符串
 */
function getUrlParams(url) {
  const params = {}
  const queryString = url.split('?')[1]
  
  if (queryString) {
    queryString.split('&').forEach(item => {
      const [key, value] = item.split('=')
      params[key] = decodeURIComponent(value)
    })
  }
  
  return params
}

/**
 * 验证手机号
 * @param {String} phone 手机号
 */
function validatePhone(phone) {
  return /^1[3-9]\d{9}$/.test(phone)
}

/**
 * 验证邮箱
 * @param {String} email 邮箱
 */
function validateEmail(email) {
  return /^[a-zA-Z0-9_-]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$/.test(email)
}

/**
 * 隐藏手机号中间4位
 * @param {String} phone 手机号
 */
function hidePhone(phone) {
  if (!phone) return ''
  return phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
}

/**
 * 生成随机字符串
 * @param {Number} length 长度
 */
function randomString(length = 8) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  let result = ''
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

/**
 * 数组去重
 * @param {Array} arr 数组
 * @param {String} key 去重的key（对象数组使用）
 */
function unique(arr, key) {
  if (!Array.isArray(arr)) return []
  
  if (key) {
    const seen = new Map()
    return arr.filter(item => !seen.has(item[key]) && seen.set(item[key], 1))
  }
  
  return [...new Set(arr)]
}

/**
 * 显示加载提示
 * @param {String} title 提示文字
 */
function showLoading(title = '加载中...') {
  wx.showLoading({
    title,
    mask: true
  })
}

/**
 * 隐藏加载提示
 */
function hideLoading() {
  wx.hideLoading()
}

/**
 * 显示成功提示
 * @param {String} title 提示文字
 */
function showSuccess(title) {
  wx.showToast({
    title,
    icon: 'success',
    duration: 2000
  })
}

/**
 * 显示失败提示
 * @param {String} title 提示文字
 */
function showError(title) {
  wx.showToast({
    title,
    icon: 'none',
    duration: 2000
  })
}

module.exports = {
  formatTime,
  formatMoney,
  debounce,
  throttle,
  deepClone,
  getUrlParams,
  validatePhone,
  validateEmail,
  hidePhone,
  randomString,
  unique,
  showLoading,
  hideLoading,
  showSuccess,
  showError
}
