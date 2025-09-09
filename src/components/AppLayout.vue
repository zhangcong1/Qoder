<template>
  <div class="app-layout" :class="{ 'mobile': isMobile, 'dark': isDarkTheme }">
    <!-- 全局Loading -->
    <div v-show="globalLoading" class="global-loading">
      <div class="loading-spinner">
        <el-icon class="el-icon-loading"></el-icon>
      </div>
    </div>
    
    <!-- 顶部导航 -->
    <AppHeader />
    
    <!-- 主要内容区域 -->
    <main class="main-content">
      <router-view />
    </main>
    
    <!-- 底部 -->
    <AppFooter />
    
    <!-- 返回顶部按钮 -->
    <BackToTop v-show="showBackToTop" />
    
    <!-- 全局通知 -->
    <div class="notifications-container">
      <transition-group name="notification" tag="div">
        <div
          v-for="notification in notifications"
          :key="notification.id"
          :class="['notification', `notification--${notification.type}`]"
        >
          <i :class="getNotificationIcon(notification.type)"></i>
          <span class="notification__message">{{ notification.message }}</span>
          <i 
            class="el-icon-close notification__close"
            @click="removeNotification(notification.id)"
          ></i>
        </div>
      </transition-group>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import AppHeader from './AppHeader.vue'
import AppFooter from './AppFooter.vue'
import BackToTop from '@/components/BackToTop.vue'

export default {
  name: 'AppLayout',
  
  components: {
    AppHeader,
    AppFooter,
    BackToTop
  },
  
  data() {
    return {
      showBackToTop: false
    }
  },
  
  computed: {
    ...mapGetters({
      globalLoading: 'ui/globalLoading',
      isMobile: 'ui/isMobile',
      isDarkTheme: 'ui/isDarkTheme',
      notifications: 'ui/notifications'
    })
  },
  
  mounted() {
    this.initLayout()
  },
  
  methods: {
    ...mapActions({
      removeNotification: 'ui/removeNotification',
      updateScreenSize: 'ui/updateScreenSize'
    }),
    
    initLayout() {
      // 监听窗口大小变化
      this.$addEventListener(window, 'resize', this.handleResize)
      
      // 监听滚动事件
      this.$addEventListener(window, 'scroll', this.handleScroll)
      
      // 监听主题变化
      this.watchThemeChange()
    },
    
    handleResize() {
      const { innerWidth, innerHeight } = window
      this.updateScreenSize({ width: innerWidth, height: innerHeight })
    },
    
    handleScroll() {
      this.showBackToTop = window.pageYOffset > 300
    },
    
    watchThemeChange() {
      // 监听系统主题变化
      if (window.matchMedia) {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
        mediaQuery.addListener(this.handleSystemThemeChange)
      }
    },
    
    handleSystemThemeChange(e) {
      if (this.$store.getters['ui/theme'] === 'auto') {
        document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light')
      }
    },
    
    getNotificationIcon(type) {
      const icons = {
        success: 'el-icon-circle-check',
        error: 'el-icon-circle-close',
        warning: 'el-icon-warning',
        info: 'el-icon-info'
      }
      return icons[type] || icons.info
    }
  }
}
</script>

<style lang="scss" scoped>
.app-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  
  &.mobile {
    .main-content {
      padding: 0;
    }
  }
  
  &.dark {
    background-color: var(--bg-dark);
    color: var(--text-dark);
  }
}

.global-loading {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.9);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  
  .loading-spinner {
    font-size: 32px;
    color: var(--primary-color);
    animation: rotate 1s linear infinite;
  }
}

.main-content {
  flex: 1;
  min-height: calc(100vh - 140px);
  padding: var(--spacing-md);
  
  @media (max-width: 768px) {
    padding: var(--spacing-sm);
  }
}

.notifications-container {
  position: fixed;
  top: 80px;
  right: 20px;
  z-index: 3000;
  max-width: 400px;
  
  @media (max-width: 768px) {
    left: 20px;
    right: 20px;
    max-width: none;
  }
}

.notification {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  margin-bottom: 8px;
  border-radius: 4px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  background: white;
  border-left: 4px solid;
  
  &--success {
    border-left-color: #67c23a;
    
    i:first-child {
      color: #67c23a;
    }
  }
  
  &--error {
    border-left-color: #f56c6c;
    
    i:first-child {
      color: #f56c6c;
    }
  }
  
  &--warning {
    border-left-color: #e6a23c;
    
    i:first-child {
      color: #e6a23c;
    }
  }
  
  &--info {
    border-left-color: #409eff;
    
    i:first-child {
      color: #409eff;
    }
  }
  
  &__message {
    flex: 1;
    margin: 0 12px;
    font-size: 14px;
    line-height: 1.4;
  }
  
  &__close {
    cursor: pointer;
    opacity: 0.6;
    transition: opacity 0.2s;
    
    &:hover {
      opacity: 1;
    }
  }
}

// 通知动画
.notification-enter-active,
.notification-leave-active {
  transition: all 0.3s ease;
}

.notification-enter {
  opacity: 0;
  transform: translateX(100%);
}

.notification-leave-to {
  opacity: 0;
  transform: translateX(100%);
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>