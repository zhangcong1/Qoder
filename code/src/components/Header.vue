<template>
  <header class="header">
    <div class="header-container">
      <!-- Logo -->
      <div class="header-left">
        <router-link to="/" class="logo">
          <span class="logo-icon">📚</span>
          <span class="logo-text">技术博客</span>
        </router-link>
      </div>

      <!-- 导航菜单 -->
      <nav class="header-nav" :class="{ 'mobile-open': mobileMenuOpen }">
        <ul class="nav-list">
          <li class="nav-item">
            <router-link to="/" class="nav-link" exact>首页</router-link>
          </li>
          <li 
            class="nav-item dropdown" 
            @mouseenter="showDropdown = true"
            @mouseleave="showDropdown = false"
          >
            <a href="#" class="nav-link" @click.prevent>
              技术分类
              <span class="dropdown-arrow">▼</span>
            </a>
            <ul class="dropdown-menu" v-show="showDropdown">
              <li v-for="category in categories" :key="category.id">
                <router-link 
                  :to="`/category/${category.slug}`" 
                  class="dropdown-link"
                  @click.native="showDropdown = false"
                >
                  <span class="category-icon">{{ category.icon }}</span>
                  {{ category.name }}
                </router-link>
              </li>
            </ul>
          </li>
          <li class="nav-item">
            <router-link to="/about" class="nav-link">关于</router-link>
          </li>
        </ul>
      </nav>

      <!-- 搜索和用户区域 -->
      <div class="header-right">
        <!-- 搜索框 -->
        <div class="search-container" :class="{ 'search-active': searchFocused }">
          <div class="search-box">
            <input
              type="text"
              class="search-input"
              placeholder="搜索技术文章..."
              v-model="searchKeyword"
              @focus="handleSearchFocus"
              @blur="handleSearchBlur"
              @keyup.enter="performSearch"
              @input="handleSearchInput"
            />
            <button class="search-btn" @click="performSearch">
              <span class="search-icon">🔍</span>
            </button>
          </div>
          
          <!-- 搜索建议 -->
          <div class="search-suggestions" v-show="showSuggestions && suggestions.length > 0">
            <ul class="suggestions-list">
              <li 
                v-for="suggestion in suggestions" 
                :key="suggestion.id"
                class="suggestion-item"
                @click="selectSuggestion(suggestion)"
              >
                <span class="suggestion-icon">📄</span>
                <span class="suggestion-text">{{ suggestion.title }}</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- 主题切换 -->
        <button class="theme-toggle" @click="toggleTheme" :title="`切换到${theme === 'light' ? '深色' : '浅色'}模式`">
          <span class="theme-icon">{{ theme === 'light' ? '🌙' : '☀️' }}</span>
        </button>

        <!-- 用户菜单 -->
        <div class="user-menu" v-if="isAuthenticated">
          <img 
            :src="currentUser.avatar" 
            :alt="currentUser.name"
            class="user-avatar"
            @click="toggleUserMenu"
          />
          <div class="user-dropdown" v-show="userMenuOpen">
            <div class="user-info">
              <img :src="currentUser.avatar" :alt="currentUser.name" class="dropdown-avatar" />
              <div class="user-details">
                <div class="user-name">{{ currentUser.name }}</div>
                <div class="user-level">{{ currentUser.level }}</div>
              </div>
            </div>
            <ul class="user-menu-list">
              <li><a href="#" class="user-menu-link">我的文章</a></li>
              <li><a href="#" class="user-menu-link">收藏夹</a></li>
              <li><a href="#" class="user-menu-link">设置</a></li>
              <li><hr class="menu-divider" /></li>
              <li><a href="#" class="user-menu-link" @click="handleLogout">退出登录</a></li>
            </ul>
          </div>
        </div>

        <!-- 登录按钮 -->
        <button v-else class="login-btn" @click="handleLogin">登录</button>

        <!-- 移动端菜单按钮 -->
        <button class="mobile-menu-btn" @click="toggleMobileMenu">
          <span class="menu-icon">☰</span>
        </button>
      </div>
    </div>

    <!-- 移动端遮罩 -->
    <div 
      class="mobile-overlay" 
      v-show="mobileMenuOpen"
      @click="toggleMobileMenu"
    ></div>
  </header>
</template>

<script>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'

export default {
  name: 'BlogHeader',
  setup() {
    const store = useStore()
    const router = useRouter()
    
    // 响应式数据
    const searchKeyword = ref('')
    const searchFocused = ref(false)
    const showSuggestions = ref(false)
    const showDropdown = ref(false)
    const userMenuOpen = ref(false)
    const debounceTimer = ref(null)
    
    // 计算属性
    const categories = computed(() => store.state.category.categories)
    const suggestions = computed(() => store.state.search.suggestions)
    const theme = computed(() => store.state.ui.theme)
    const mobileMenuOpen = computed(() => store.state.ui.mobileMenuOpen)
    const isAuthenticated = computed(() => store.getters['user/isAuthenticated'])
    const currentUser = computed(() => store.getters['user/currentUser'])
    
    // 方法
    const handleSearchFocus = () => {
      searchFocused.value = true
      showSuggestions.value = true
    }
    
    const handleSearchBlur = () => {
      // 延迟隐藏建议，允许点击建议项
      setTimeout(() => {
        searchFocused.value = false
        showSuggestions.value = false
      }, 200)
    }
    
    const handleSearchInput = () => {
      // 防抖处理搜索建议
      clearTimeout(debounceTimer.value)
      debounceTimer.value = setTimeout(() => {
        if (searchKeyword.value.trim()) {
          store.dispatch('search/fetchSearchSuggestions', searchKeyword.value)
        }
      }, 300)
    }
    
    const performSearch = async () => {
      if (!searchKeyword.value.trim()) return
      
      try {
        await router.push({
          name: 'SearchResults',
          query: { q: searchKeyword.value }
        })
        showSuggestions.value = false
      } catch (error) {
        // 路由重复跳转错误忽略
        if (error.name !== 'NavigationDuplicated') {
          console.error('搜索跳转失败:', error)
        }
      }
    }
    
    const selectSuggestion = (suggestion) => {
      if (suggestion.type === 'article') {
        router.push(`/article/${suggestion.id}`)
      }
      showSuggestions.value = false
    }
    
    const toggleTheme = () => {
      const newTheme = theme.value === 'light' ? 'dark' : 'light'
      store.dispatch('ui/setTheme', newTheme)
      store.dispatch('ui/showToast', {
        message: `已切换到${newTheme === 'light' ? '浅色' : '深色'}模式`,
        type: 'success'
      })
    }
    
    const toggleUserMenu = () => {
      userMenuOpen.value = !userMenuOpen.value
    }
    
    const toggleMobileMenu = () => {
      store.dispatch('ui/toggleMobileMenu')
    }
    
    const handleLogin = async () => {
      try {
        // 模拟登录
        await store.dispatch('user/login', { username: 'demo', password: 'demo' })
        store.dispatch('ui/showToast', {
          message: '登录成功',
          type: 'success'
        })
      } catch (error) {
        store.dispatch('ui/showToast', {
          message: '登录失败',
          type: 'error'
        })
      }
    }
    
    const handleLogout = async () => {
      try {
        await store.dispatch('user/logout')
        userMenuOpen.value = false
        store.dispatch('ui/showToast', {
          message: '已退出登录',
          type: 'success'
        })
      } catch (error) {
        store.dispatch('ui/showToast', {
          message: '退出登录失败',
          type: 'error'
        })
      }
    }
    
    // 点击外部关闭菜单
    const handleClickOutside = (event) => {
      // 在setup中无法直接访问$el，这里需要在组件挂载后设置
      const headerEl = document.querySelector('.header')
      if (headerEl && !headerEl.contains(event.target)) {
        userMenuOpen.value = false
        showDropdown.value = false
      }
    }
    
    // 生命周期
    onMounted(async () => {
      // 获取分类列表
      try {
        await store.dispatch('category/fetchCategories')
      } catch (error) {
        console.error('获取分类失败:', error)
      }
      
      document.addEventListener('click', handleClickOutside)
    })
    
    onUnmounted(() => {
      document.removeEventListener('click', handleClickOutside)
      if (debounceTimer.value) {
        clearTimeout(debounceTimer.value)
      }
    })
    
    return {
      // 响应式数据
      searchKeyword,
      searchFocused,
      showSuggestions,
      showDropdown,
      userMenuOpen,
      
      // 计算属性
      categories,
      suggestions,
      theme,
      mobileMenuOpen,
      isAuthenticated,
      currentUser,
      
      // 方法
      handleSearchFocus,
      handleSearchBlur,
      handleSearchInput,
      performSearch,
      selectSuggestion,
      toggleTheme,
      toggleUserMenu,
      toggleMobileMenu,
      handleLogin,
      handleLogout
    }
  }
}
</script>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 1000;
  background: #fff;
  border-bottom: 1px solid #e4e6ea;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.header-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  height: 60px;
}

/* Logo */
.logo {
  display: flex;
  align-items: center;
  text-decoration: none;
  color: #1e80ff;
  font-weight: bold;
  font-size: 20px;
}

.logo-icon {
  margin-right: 8px;
  font-size: 24px;
}

.logo-text {
  color: #2e3135;
}

/* 导航菜单 */
.header-nav {
  display: flex;
  align-items: center;
}

.nav-list {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-item {
  position: relative;
  margin: 0 20px;
}

.nav-link {
  display: flex;
  align-items: center;
  padding: 10px 0;
  color: #2e3135;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}

.nav-link:hover,
.nav-link.router-link-active {
  color: #1e80ff;
}

.dropdown-arrow {
  margin-left: 4px;
  font-size: 12px;
  transition: transform 0.2s;
}

.dropdown:hover .dropdown-arrow {
  transform: rotate(180deg);
}

/* 下拉菜单 */
.dropdown-menu {
  position: absolute;
  top: 100%;
  left: 0;
  min-width: 160px;
  background: #fff;
  border: 1px solid #e4e6ea;
  border-radius: 6px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  list-style: none;
  margin: 0;
  padding: 8px 0;
  z-index: 1001;
}

.dropdown-link {
  display: flex;
  align-items: center;
  padding: 8px 16px;
  color: #2e3135;
  text-decoration: none;
  transition: background-color 0.2s;
}

.dropdown-link:hover {
  background-color: #f4f5f5;
  color: #1e80ff;
}

.category-icon {
  margin-right: 8px;
}

/* 搜索区域 */
.search-container {
  position: relative;
  margin-right: 16px;
}

.search-box {
  display: flex;
  align-items: center;
  background: #f4f5f5;
  border-radius: 20px;
  padding: 0 12px;
  transition: all 0.2s;
}

.search-active .search-box {
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.search-input {
  border: none;
  outline: none;
  background: transparent;
  padding: 8px 8px 8px 0;
  width: 200px;
  font-size: 14px;
  color: #2e3135;
}

.search-input::placeholder {
  color: #8a919f;
}

.search-btn {
  border: none;
  background: transparent;
  cursor: pointer;
  padding: 4px;
  color: #8a919f;
}

.search-icon {
  font-size: 16px;
}

/* 搜索建议 */
.search-suggestions {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: #fff;
  border: 1px solid #e4e6ea;
  border-radius: 6px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin-top: 4px;
  max-height: 300px;
  overflow-y: auto;
}

.suggestions-list {
  list-style: none;
  margin: 0;
  padding: 8px 0;
}

.suggestion-item {
  display: flex;
  align-items: center;
  padding: 8px 16px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.suggestion-item:hover {
  background-color: #f4f5f5;
}

.suggestion-icon {
  margin-right: 8px;
  font-size: 14px;
}

.suggestion-text {
  font-size: 14px;
  color: #2e3135;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 主题切换 */
.theme-toggle {
  border: none;
  background: transparent;
  cursor: pointer;
  padding: 8px;
  margin-right: 16px;
  border-radius: 50%;
  transition: background-color 0.2s;
}

.theme-toggle:hover {
  background-color: #f4f5f5;
}

.theme-icon {
  font-size: 18px;
}

/* 用户菜单 */
.user-menu {
  position: relative;
}

.user-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  cursor: pointer;
  border: 2px solid transparent;
  transition: border-color 0.2s;
}

.user-avatar:hover {
  border-color: #1e80ff;
}

.user-dropdown {
  position: absolute;
  top: 100%;
  right: 0;
  min-width: 200px;
  background: #fff;
  border: 1px solid #e4e6ea;
  border-radius: 6px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin-top: 8px;
  padding: 16px 0;
  z-index: 1001;
}

.user-info {
  display: flex;
  align-items: center;
  padding: 0 16px 12px;
  border-bottom: 1px solid #e4e6ea;
  margin-bottom: 8px;
}

.dropdown-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  margin-right: 12px;
}

.user-name {
  font-weight: 600;
  color: #2e3135;
  margin-bottom: 2px;
}

.user-level {
  font-size: 12px;
  color: #8a919f;
}

.user-menu-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.user-menu-link {
  display: block;
  padding: 8px 16px;
  color: #2e3135;
  text-decoration: none;
  transition: background-color 0.2s;
}

.user-menu-link:hover {
  background-color: #f4f5f5;
  color: #1e80ff;
}

.menu-divider {
  border: none;
  border-top: 1px solid #e4e6ea;
  margin: 8px 0;
}

/* 登录按钮 */
.login-btn {
  background: #1e80ff;
  border: none;
  color: #fff;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  transition: background-color 0.2s;
}

.login-btn:hover {
  background: #0066cc;
}

/* 移动端菜单按钮 */
.mobile-menu-btn {
  display: none;
  border: none;
  background: transparent;
  cursor: pointer;
  padding: 8px;
  margin-left: 8px;
}

.menu-icon {
  font-size: 18px;
  color: #2e3135;
}

/* 移动端遮罩 */
.mobile-overlay {
  display: none;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 999;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .header-container {
    padding: 0 16px;
  }

  .header-nav {
    position: fixed;
    top: 60px;
    left: -100%;
    width: 280px;
    height: calc(100vh - 60px);
    background: #fff;
    border-right: 1px solid #e4e6ea;
    transition: left 0.3s;
    z-index: 1000;
    padding: 20px 0;
  }

  .header-nav.mobile-open {
    left: 0;
  }

  .mobile-overlay {
    display: block;
  }

  .nav-list {
    flex-direction: column;
  }

  .nav-item {
    margin: 0;
    width: 100%;
  }

  .nav-link {
    padding: 12px 20px;
    border-bottom: 1px solid #f4f5f5;
  }

  .dropdown-menu {
    position: static;
    border: none;
    box-shadow: none;
    background: #f8f9fa;
    padding-left: 20px;
  }

  .search-container {
    margin-right: 8px;
  }

  .search-input {
    width: 120px;
  }

  .theme-toggle {
    margin-right: 8px;
  }

  .mobile-menu-btn {
    display: block;
  }
}

@media (max-width: 480px) {
  .search-input {
    width: 100px;
  }

  .logo-text {
    display: none;
  }
}

/* 深色模式 */
.dark .header {
  background: #1a1a1a;
  border-bottom-color: #333;
}

.dark .logo-text {
  color: #fff;
}

.dark .nav-link {
  color: #e0e0e0;
}

.dark .nav-link:hover,
.dark .nav-link.router-link-active {
  color: #1e80ff;
}

.dark .dropdown-menu {
  background: #2a2a2a;
  border-color: #333;
}

.dark .dropdown-link {
  color: #e0e0e0;
}

.dark .dropdown-link:hover {
  background-color: #333;
}

.dark .search-box {
  background: #333;
}

.dark .search-active .search-box {
  background: #2a2a2a;
}

.dark .search-input {
  color: #e0e0e0;
}

.dark .search-suggestions {
  background: #2a2a2a;
  border-color: #333;
}

.dark .suggestion-item:hover {
  background-color: #333;
}

.dark .suggestion-text {
  color: #e0e0e0;
}

.dark .theme-toggle:hover {
  background-color: #333;
}

.dark .user-dropdown {
  background: #2a2a2a;
  border-color: #333;
}

.dark .user-name {
  color: #e0e0e0;
}

.dark .user-menu-link {
  color: #e0e0e0;
}

.dark .user-menu-link:hover {
  background-color: #333;
}

.dark .menu-divider {
  border-color: #333;
}

.dark .menu-icon {
  color: #e0e0e0;
}

.dark .header-nav {
  background: #1a1a1a;
  border-right-color: #333;
}
</style>