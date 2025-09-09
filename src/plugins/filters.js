import { formatTime, getRelativeTime, formatNumber } from '@/utils'

/**
 * 格式化时间过滤器
 */
export const timeFormat = (value, format = 'YYYY-MM-DD HH:mm:ss') => {
  return formatTime(value, format)
}

/**
 * 相对时间过滤器
 */
export const timeFromNow = (value) => {
  return getRelativeTime(value)
}

/**
 * 数字格式化过滤器
 */
export const numberFormat = (value) => {
  return formatNumber(value)
}

/**
 * 文本截断过滤器
 */
export const truncate = (value, length = 100, suffix = '...') => {
  if (!value) return ''
  if (value.length <= length) return value
  return value.slice(0, length) + suffix
}

/**
 * 首字母大写过滤器
 */
export const capitalize = (value) => {
  if (!value) return ''
  return value.charAt(0).toUpperCase() + value.slice(1)
}

/**
 * 货币格式化过滤器
 */
export const currency = (value, symbol = '¥') => {
  if (!value) return symbol + '0.00'
  return symbol + Number(value).toFixed(2)
}

/**
 * 百分比格式化过滤器
 */
export const percentage = (value, decimals = 2) => {
  if (!value) return '0%'
  return (Number(value) * 100).toFixed(decimals) + '%'
}

/**
 * 文件大小格式化过滤器
 */
export const fileSize = (value) => {
  if (!value) return '0 B'
  const units = ['B', 'KB', 'MB', 'GB', 'TB']
  let size = Number(value)
  let unitIndex = 0
  
  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024
    unitIndex++
  }
  
  return size.toFixed(2) + ' ' + units[unitIndex]
}

/**
 * HTML标签移除过滤器
 */
export const stripTags = (value) => {
  if (!value) return ''
  return value.replace(/<[^>]*>/g, '')
}

/**
 * 高亮关键词过滤器
 */
export const highlight = (value, keyword) => {
  if (!value || !keyword) return value
  const regex = new RegExp(`(${keyword})`, 'gi')
  return value.replace(regex, '<mark>$1</mark>')
}