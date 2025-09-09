import { mapGetters } from 'vuex'
import { formatTime, getRelativeTime, formatNumber } from '@/utils'

export default {
  computed: {
    ...mapGetters({
      // UI状态
      globalLoading: 'ui/globalLoading',
      isMobile: 'ui/isMobile',
      isTablet: 'ui/isTablet',
      isDesktop: 'ui/isDesktop',
      theme: 'ui/theme',
      
      // 用户状态
      isLogin: 'user/isLogin',
      userInfo: 'user/userInfo'
    })
  },
  
  methods: {
    // 显示成功消息
    $success(message) {
      this.$store.dispatch('ui/showSuccess', message)
    },
    
    // 显示错误消息
    $error(message) {
      this.$store.dispatch('ui/showError', message)
    },
    
    // 显示警告消息
    $warning(message) {
      this.$store.dispatch('ui/showWarning', message)
    },
    
    // 显示信息消息
    $info(message) {
      this.$store.dispatch('ui/showInfo', message)
    },
    
    // 确认对话框
    $confirm(message, title = '提示') {
      return this.$confirm(message, title, {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
    },
    
    // 检查权限
    $hasPermission(permission) {
      if (!this.isLogin) return false
      const roles = this.userInfo?.roles || []
      if (typeof permission === 'string') {
        return roles.includes(permission)
      }
      if (Array.isArray(permission)) {
        return permission.some(p => roles.includes(p))
      }
      return false
    },
    
    // 跳转到登录页
    $toLogin() {
      this.$router.push({
        path: '/login',
        query: { redirect: this.$route.fullPath }
      })
    },
    
    // 格式化时间
    $formatTime(time, format = 'YYYY-MM-DD HH:mm:ss') {
      if (!time) return ''
      return formatTime(time, format)
    },
    
    // 相对时间
    $timeFromNow(time) {
      if (!time) return ''
      return getRelativeTime(time)
    },
    
    // 格式化数字
    $formatNumber(number) {
      if (!number) return '0'
      return formatNumber(number)
    },
    
    // 截断文本
    $truncate(text, length = 100, suffix = '...') {
      if (!text) return ''
      if (text.length <= length) return text
      return text.slice(0, length) + suffix
    },
    
    // 复制到剪贴板
    async $copyToClipboard(text) {
      try {
        if (navigator.clipboard) {
          await navigator.clipboard.writeText(text)
        } else {
          // 兼容旧浏览器
          const textArea = document.createElement('textarea')
          textArea.value = text
          document.body.appendChild(textArea)
          textArea.focus()
          textArea.select()
          document.execCommand('copy')
          document.body.removeChild(textArea)
        }
        this.$success('复制成功')
        return true
      } catch (error) {
        this.$error('复制失败')
        return false
      }
    },
    
    // 下载文件
    $download(url, filename) {
      const link = document.createElement('a')
      link.href = url
      link.download = filename
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    },
    
    // 防抖函数
    $debounce(func, wait, immediate = false) {
      let timeout
      return function executedFunction(...args) {
        const later = () => {
          timeout = null
          if (!immediate) func(...args)
        }
        const callNow = immediate && !timeout
        clearTimeout(timeout)
        timeout = setTimeout(later, wait)
        if (callNow) func(...args)
      }
    },
    
    // 节流函数
    $throttle(func, limit) {
      let inThrottle
      return function executedFunction(...args) {
        if (!inThrottle) {
          func.apply(this, args)
          inThrottle = true
          setTimeout(() => {
            inThrottle = false
          }, limit)
        }
      }
    }
  },
  
  // 组件销毁前清理定时器和事件监听器
  beforeDestroy() {
    // 清理定时器
    if (this._timers) {
      this._timers.forEach(timer => clearTimeout(timer))
    }
    
    // 清理事件监听器
    if (this._listeners) {
      this._listeners.forEach(({ element, event, handler }) => {
        element.removeEventListener(event, handler)
      })
    }
  },
  
  methods: {
    // 添加定时器（会在组件销毁时自动清理）
    $setTimeout(callback, delay) {
      if (!this._timers) {
        this._timers = []
      }
      const timer = setTimeout(callback, delay)
      this._timers.push(timer)
      return timer
    },
    
    // 添加事件监听器（会在组件销毁时自动清理）
    $addEventListener(element, event, handler, options) {
      if (!this._listeners) {
        this._listeners = []
      }
      element.addEventListener(event, handler, options)
      this._listeners.push({ element, event, handler })
    }
  }
}