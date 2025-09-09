/**
 * 点击外部指令
 */
export const clickOutside = {
  bind(el, binding) {
    function documentHandler(e) {
      if (el.contains(e.target)) {
        return false
      }
      if (binding.expression) {
        binding.value(e)
      }
    }
    el.__vueClickOutside__ = documentHandler
    document.addEventListener('click', documentHandler)
  },
  unbind(el) {
    document.removeEventListener('click', el.__vueClickOutside__)
    delete el.__vueClickOutside__
  }
}

/**
 * 复制到剪贴板指令
 */
export const copy = {
  bind(el, binding) {
    el.addEventListener('click', () => {
      const text = binding.value || el.innerText
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
          console.log('复制成功')
        }).catch(err => {
          console.error('复制失败:', err)
        })
      } else {
        // 兼容旧浏览器
        const textArea = document.createElement('textarea')
        textArea.value = text
        document.body.appendChild(textArea)
        textArea.focus()
        textArea.select()
        try {
          document.execCommand('copy')
          console.log('复制成功')
        } catch (err) {
          console.error('复制失败:', err)
        }
        document.body.removeChild(textArea)
      }
    })
  }
}

/**
 * 长按指令
 */
export const longPress = {
  bind(el, binding) {
    if (typeof binding.value !== 'function') {
      throw new Error('长按指令需要一个函数作为值')
    }
    
    let pressTimer = null
    
    const start = (e) => {
      if (e.type === 'click' && e.button !== 0) {
        return
      }
      
      if (pressTimer === null) {
        pressTimer = setTimeout(() => {
          binding.value()
        }, 1000)
      }
    }
    
    const cancel = () => {
      if (pressTimer !== null) {
        clearTimeout(pressTimer)
        pressTimer = null
      }
    }
    
    el.addEventListener('mousedown', start)
    el.addEventListener('touchstart', start)
    el.addEventListener('click', cancel)
    el.addEventListener('mouseout', cancel)
    el.addEventListener('touchend', cancel)
    el.addEventListener('touchcancel', cancel)
  }
}

/**
 * 滚动到顶部指令
 */
export const scrollTop = {
  bind(el, binding) {
    el.addEventListener('click', () => {
      const duration = binding.value || 300
      const start = window.pageYOffset
      const startTime = performance.now()
      
      function scroll() {
        const now = performance.now()
        const time = Math.min(1, ((now - startTime) / duration))
        const timeFunction = time * (2 - time)
        window.scroll(0, Math.ceil((timeFunction * start)))
        
        if (window.pageYOffset === 0) {
          return
        }
        requestAnimationFrame(scroll)
      }
      scroll()
    })
  }
}

/**
 * 防抖指令
 */
export const debounce = {
  inserted(el, binding) {
    let timer
    el.addEventListener('click', () => {
      if (timer) {
        clearTimeout(timer)
      }
      timer = setTimeout(() => {
        binding.value()
      }, 1000)
    })
  }
}

/**
 * 节流指令
 */
export const throttle = {
  inserted(el, binding) {
    let throttled = false
    el.addEventListener('click', () => {
      if (!throttled) {
        binding.value()
        throttled = true
        setTimeout(() => {
          throttled = false
        }, 1000)
      }
    })
  }
}

/**
 * 懒加载指令
 */
export const lazy = {
  inserted(el, binding) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target
          img.src = binding.value
          img.classList.remove('lazy')
          observer.unobserve(img)
        }
      })
    })
    
    el.classList.add('lazy')
    observer.observe(el)
  }
}

/**
 * 权限指令
 */
export const permission = {
  inserted(el, binding, vnode) {
    const { value } = binding
    const roles = vnode.context.$store.getters['user/userInfo']?.roles || []
    
    if (value && value instanceof Array && value.length > 0) {
      const hasPermission = roles.some(role => {
        return value.includes(role)
      })
      
      if (!hasPermission) {
        el.parentNode && el.parentNode.removeChild(el)
      }
    } else {
      throw new Error('权限指令需要一个角色数组作为值')
    }
  }
}