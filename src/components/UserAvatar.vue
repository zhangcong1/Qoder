<template>
  <div 
    class="user-avatar"
    :class="avatarClass"
    :style="avatarStyle"
    @click="handleClick"
  >
    <img 
      v-if="user && user.avatar"
      :src="user.avatar"
      :alt="user.nickname || user.username"
      class="avatar-image"
      @error="handleImageError"
    >
    <div v-else class="avatar-placeholder">
      {{ getInitials() }}
    </div>
    
    <!-- 在线状态指示器 -->
    <div 
      v-if="showStatus && user && user.isOnline"
      class="status-indicator"
    ></div>
    
    <!-- 认证标识 -->
    <div 
      v-if="showVerified && user && user.isVerified"
      class="verified-badge"
    >
      <i class="el-icon-check"></i>
    </div>
  </div>
</template>

<script>
import { DEFAULT_AVATAR } from '@/utils/constants'

export default {
  name: 'UserAvatar',
  
  props: {
    user: {
      type: Object,
      default: () => null
    },
    size: {
      type: [Number, String],
      default: 40
    },
    shape: {
      type: String,
      default: 'circle', // circle, square
      validator: value => ['circle', 'square'].includes(value)
    },
    showStatus: {
      type: Boolean,
      default: false
    },
    showVerified: {
      type: Boolean,
      default: true
    },
    clickable: {
      type: Boolean,
      default: true
    }
  },
  
  // 添加组件销毁前的清理
  beforeDestroy() {
    // 清理可能的事件监听器和引用
    this.$el && this.$el.removeEventListener && this.$el.removeEventListener('click', this.handleClick)
  },

  computed: {
    avatarClass() {
      return {
        [`avatar--${this.shape}`]: true,
        'avatar--clickable': this.clickable,
        'avatar--small': this.size <= 24,
        'avatar--large': this.size >= 60
      }
    },
    
    avatarStyle() {
      const sizeValue = typeof this.size === 'number' ? `${this.size}px` : this.size
      return {
        width: sizeValue,
        height: sizeValue,
        fontSize: `${Math.floor(this.size * 0.4)}px`
      }
    }
  },
  
  methods: {
    getInitials() {
      if (!this.user) return '?'
      
      const name = this.user.nickname || this.user.username || '用户'
      if (name.length === 1) return name
      
      // 中文名取最后两个字符
      if (/[\u4e00-\u9fa5]/.test(name)) {
        return name.slice(-2)
      }
      
      // 英文名取首字母
      const words = name.split(' ')
      if (words.length >= 2) {
        return (words[0][0] + words[1][0]).toUpperCase()
      }
      
      return name.slice(0, 2).toUpperCase()
    },
    
    handleImageError(event) {
      event.target.src = DEFAULT_AVATAR
    },
    
    handleClick() {
      if (!this.clickable) return
      
      // 确保user对象和id都存在
      if (this.user && this.user.id) {
        this.$emit('click', this.user)
        
        // 如果在路由环境中，跳转到用户主页
        if (this.$router) {
          this.$router.push(`/user/${this.user.id}`)
        }
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.user-avatar {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-tertiary);
  color: var(--text-secondary);
  font-weight: 500;
  overflow: hidden;
  flex-shrink: 0;
  
  &--circle {
    border-radius: 50%;
  }
  
  &--square {
    border-radius: 6px;
  }
  
  &--clickable {
    cursor: pointer;
    transition: all 0.2s ease;
    
    &:hover {
      transform: scale(1.05);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
    }
  }
  
  &--small {
    .status-indicator {
      width: 6px;
      height: 6px;
      border-width: 1px;
    }
    
    .verified-badge {
      width: 12px;
      height: 12px;
      
      i {
        font-size: 8px;
      }
    }
  }
  
  &--large {
    .status-indicator {
      width: 12px;
      height: 12px;
      border-width: 2px;
    }
    
    .verified-badge {
      width: 20px;
      height: 20px;
      
      i {
        font-size: 12px;
      }
    }
  }
}

.avatar-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  font-weight: 600;
}

.status-indicator {
  position: absolute;
  top: -2px;
  right: -2px;
  width: 10px;
  height: 10px;
  background: #52c41a;
  border: 2px solid var(--bg-primary);
  border-radius: 50%;
  z-index: 1;
}

.verified-badge {
  position: absolute;
  bottom: -2px;
  right: -2px;
  width: 16px;
  height: 16px;
  background: var(--primary-color);
  border: 2px solid var(--bg-primary);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1;
  
  i {
    color: white;
    font-size: 10px;
    font-weight: bold;
  }
}

// 不同尺寸的预设样式
.avatar-xs {
  width: 20px;
  height: 20px;
  font-size: 8px;
}

.avatar-sm {
  width: 24px;
  height: 24px;
  font-size: 10px;
}

.avatar-md {
  width: 32px;
  height: 32px;
  font-size: 14px;
}

.avatar-lg {
  width: 40px;
  height: 40px;
  font-size: 16px;
}

.avatar-xl {
  width: 48px;
  height: 48px;
  font-size: 20px;
}

.avatar-2xl {
  width: 64px;
  height: 64px;
  font-size: 26px;
}
</style>