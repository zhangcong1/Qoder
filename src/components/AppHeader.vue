<template>
  <header class="app-header" :class="{ 'mobile': isMobile }">
    <div class="header-container">
      <!-- 左侧Logo和导航 -->
      <div class="header-left">
        <router-link to="/" class="logo">
          <img src="/images/logo.png" alt="技术博客" class="logo-image">
          <span class="logo-text">技术博客</span>
        </router-link>
        
        <!-- 主导航菜单 -->
        <nav class="nav-menu" v-show="!isMobile">
          <router-link
            v-for="item in navItems"
            :key="item.path"
            :to="item.path"
            class="nav-item"
            :class="{ 'active': isActiveNav(item.path) }"
          >
            {{ item.label }}
          </router-link>
        </nav>
      </div>
      
      <!-- 右侧功能区 -->
      <div class="header-right">
        <!-- 搜索框 -->
        <div class="search-container" v-show="!isMobile">
          <SearchBox />
        </div>
        
        <!-- 主题切换 -->
        <el-tooltip content="切换主题" placement="bottom">
          <button class="theme-toggle" @click="toggleTheme">
            <i :class="isDarkTheme ? 'el-icon-sunny' : 'el-icon-moon'"></i>
          </button>
        </el-tooltip>
        
        <!-- 用户菜单 -->
        <div class="user-menu" v-if="isLogin">
          <el-dropdown @command="handleUserMenuCommand" trigger="click">
            <div class="user-avatar-container">
              <UserAvatar 
                :user="userInfo" 
                :size="32"
                class="user-avatar"
              />
              <i class="el-icon-arrow-down"></i>
            </div>
            <el-dropdown-menu slot="dropdown" class="user-dropdown">
              <el-dropdown-item command="profile">
                <i class="el-icon-user"></i>
                个人中心
              </el-dropdown-item>
              <el-dropdown-item command="write">
                <i class="el-icon-edit"></i>
                写文章
              </el-dropdown-item>
              <el-dropdown-item command="favorites">
                <i class="el-icon-star-off"></i>
                我的收藏
              </el-dropdown-item>
              <el-dropdown-item command="settings">
                <i class="el-icon-setting"></i>
                设置
              </el-dropdown-item>
              <el-dropdown-item divided command="logout">
                <i class="el-icon-switch-button"></i>
                退出登录
              </el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
        </div>
        
        <!-- 登录按钮 -->
        <div class="auth-buttons" v-else>
          <el-button 
            type="text" 
            @click="$router.push('/login')"
            class="login-btn"
          >
            登录
          </el-button>
          <el-button 
            type="primary" 
            size="small"
            @click="$router.push('/register')"
          >
            注册
          </el-button>
        </div>
        
        <!-- 移动端菜单按钮 -->
        <button 
          class="mobile-menu-toggle" 
          v-show="isMobile"
          @click="toggleMobileMenu"
        >
          <i class="el-icon-menu"></i>
        </button>
      </div>
    </div>
    
    <!-- 移动端导航菜单 -->
    <transition name="mobile-menu">
      <div class="mobile-nav" v-show="isMobile && mobileMenuOpen">
        <div class="mobile-search">
          <SearchBox />
        </div>
        <nav class="mobile-nav-menu">
          <router-link
            v-for="item in navItems"
            :key="item.path"
            :to="item.path"
            class="mobile-nav-item"
            @click="closeMobileMenu"
          >
            {{ item.label }}
          </router-link>
        </nav>
      </div>
    </transition>
  </header>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import SearchBox from '@/components/SearchBox.vue'
import UserAvatar from '@/components/UserAvatar.vue'

export default {
  name: 'AppHeader',
  
  components: {
    SearchBox,
    UserAvatar
  },
  
  data() {
    return {
      navItems: [
        { path: '/', label: '首页' },
        { path: '/category/frontend', label: '前端' },
        { path: '/category/backend', label: '后端' },
        { path: '/category/mobile', label: '移动开发' },
        { path: '/category/ai', label: '人工智能' },
        { path: '/category/devtools', label: '开发工具' },
        { path: '/category/career', label: '代码人生' },
        { path: '/category/reading', label: '阅读' }
      ]
    }
  },
  
  computed: {
    ...mapGetters({
      isLogin: 'user/isLogin',
      userInfo: 'user/userInfo',
      isMobile: 'ui/isMobile',
      isDarkTheme: 'ui/isDarkTheme',
      mobileMenuOpen: 'ui/mobileMenuOpen'
    })
  },
  
  methods: {
    ...mapActions({
      logout: 'user/logout',
      setTheme: 'ui/setTheme',
      toggleMobileMenu: 'ui/toggleMobileMenu',
      setMobileMenuOpen: 'ui/setMobileMenuOpen'
    }),
    
    isActiveNav(path) {
      return this.$route.path === path || this.$route.path.startsWith(path + '/')
    },
    
    toggleTheme() {
      const newTheme = this.isDarkTheme ? 'light' : 'dark'
      this.setTheme(newTheme)
    },
    
    closeMobileMenu() {
      this.setMobileMenuOpen(false)
    },
    
    async handleUserMenuCommand(command) {
      switch (command) {
        case 'profile':
          this.$router.push(`/user/${this.userInfo.id}`)
          break
        case 'write':
          this.$router.push('/write')
          break
        case 'favorites':
          this.$router.push('/favorites')
          break
        case 'settings':
          this.$router.push('/settings')
          break
        case 'logout':
          try {
            await this.$confirm('确定要退出登录吗？')
            await this.logout()
            this.$success('已退出登录')
            this.$router.push('/')
          } catch (error) {
            if (error !== 'cancel') {
              this.$error('退出登录失败')
            }
          }
          break
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.app-header {
  background: var(--bg-primary);
  border-bottom: 1px solid var(--border-light);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  position: sticky;
  top: 0;
  z-index: 1000;
  
  &.mobile {
    .header-container {
      padding: 0 var(--spacing-md);
    }
  }
}

.header-container {
  max-width: var(--content-max-width);
  margin: 0 auto;
  padding: 0 var(--spacing-lg);
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.header-left {
  display: flex;
  align-items: center;
  gap: var(--spacing-xl);
}

.logo {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  text-decoration: none;
  color: var(--text-primary);
  font-size: 20px;
  font-weight: 600;
  
  &:hover {
    color: var(--primary-color);
  }
  
  .logo-image {
    width: 32px;
    height: 32px;
  }
  
  .logo-text {
    @media (max-width: 480px) {
      display: none;
    }
  }
}

.nav-menu {
  display: flex;
  align-items: center;
  gap: var(--spacing-lg);
}

.nav-item {
  color: var(--text-secondary);
  text-decoration: none;
  font-size: 14px;
  padding: 8px 12px;
  border-radius: 4px;
  transition: all 0.2s ease;
  
  &:hover {
    color: var(--primary-color);
    background: var(--bg-tertiary);
  }
  
  &.active {
    color: var(--primary-color);
    font-weight: 500;
  }
}

.header-right {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

.search-container {
  min-width: 200px;
  
  @media (max-width: 1024px) {
    min-width: 160px;
  }
}

.theme-toggle {
  width: 36px;
  height: 36px;
  border: none;
  background: var(--bg-tertiary);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  
  i {
    font-size: 16px;
    color: var(--text-secondary);
  }
  
  &:hover {
    background: var(--primary-color);
    
    i {
      color: white;
    }
  }
}

.user-avatar-container {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  cursor: pointer;
  padding: 4px;
  border-radius: 20px;
  transition: background 0.2s ease;
  
  &:hover {
    background: var(--bg-tertiary);
  }
  
  .el-icon-arrow-down {
    font-size: 12px;
    color: var(--text-tertiary);
  }
}

.auth-buttons {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  
  .login-btn {
    padding: 8px 16px;
  }
}

.mobile-menu-toggle {
  width: 36px;
  height: 36px;
  border: none;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  
  i {
    font-size: 20px;
    color: var(--text-primary);
  }
}

.mobile-nav {
  background: var(--bg-primary);
  border-top: 1px solid var(--border-light);
  padding: var(--spacing-md);
}

.mobile-search {
  margin-bottom: var(--spacing-md);
}

.mobile-nav-menu {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.mobile-nav-item {
  color: var(--text-secondary);
  text-decoration: none;
  padding: 12px 0;
  border-bottom: 1px solid var(--border-light);
  
  &:last-child {
    border-bottom: none;
  }
  
  &:hover {
    color: var(--primary-color);
  }
}

// 移动端菜单动画
.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: all 0.3s ease;
}

.mobile-menu-enter,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

// 用户下拉菜单样式
.user-dropdown {
  margin-top: 8px;
  
  .el-dropdown-menu__item {
    padding: 12px 20px;
    
    i {
      margin-right: 8px;
      width: 16px;
    }
  }
}
</style>