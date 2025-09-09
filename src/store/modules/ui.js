const uiModule = {
  namespaced: true,
  
  state: {
    // 全局loading状态
    globalLoading: false,
    
    // 侧边栏状态
    sidebarCollapsed: false,
    
    // 移动端菜单状态
    mobileMenuOpen: false,
    
    // 主题模式
    theme: localStorage.getItem('theme') || 'light',
    
    // 当前页面标题
    pageTitle: '',
    
    // 消息提示
    notifications: [],
    
    // 页面布局设置
    layout: {
      headerHeight: 60,
      footerHeight: 80,
      sidebarWidth: 260,
      contentMaxWidth: 1200
    },
    
    // 屏幕尺寸
    screenSize: {
      width: window.innerWidth,
      height: window.innerHeight,
      isMobile: window.innerWidth < 768,
      isTablet: window.innerWidth >= 768 && window.innerWidth < 1024,
      isDesktop: window.innerWidth >= 1024
    }
  },
  
  mutations: {
    SET_GLOBAL_LOADING(state, loading) {
      state.globalLoading = loading
    },
    
    TOGGLE_SIDEBAR(state) {
      state.sidebarCollapsed = !state.sidebarCollapsed
    },
    
    SET_SIDEBAR_COLLAPSED(state, collapsed) {
      state.sidebarCollapsed = collapsed
    },
    
    TOGGLE_MOBILE_MENU(state) {
      state.mobileMenuOpen = !state.mobileMenuOpen
    },
    
    SET_MOBILE_MENU_OPEN(state, open) {
      state.mobileMenuOpen = open
    },
    
    SET_THEME(state, theme) {
      state.theme = theme
      localStorage.setItem('theme', theme)
      document.documentElement.setAttribute('data-theme', theme)
    },
    
    SET_PAGE_TITLE(state, title) {
      state.pageTitle = title
    },
    
    ADD_NOTIFICATION(state, notification) {
      const id = Date.now() + Math.random()
      state.notifications.push({
        id,
        type: 'info',
        duration: 3000,
        ...notification
      })
    },
    
    REMOVE_NOTIFICATION(state, id) {
      const index = state.notifications.findIndex(n => n.id === id)
      if (index > -1) {
        state.notifications.splice(index, 1)
      }
    },
    
    CLEAR_NOTIFICATIONS(state) {
      state.notifications = []
    },
    
    UPDATE_SCREEN_SIZE(state, { width, height }) {
      state.screenSize = {
        width,
        height,
        isMobile: width < 768,
        isTablet: width >= 768 && width < 1024,
        isDesktop: width >= 1024
      }
    },
    
    UPDATE_LAYOUT(state, layoutUpdate) {
      state.layout = { ...state.layout, ...layoutUpdate }
    }
  },
  
  actions: {
    setGlobalLoading({ commit }, loading) {
      commit('SET_GLOBAL_LOADING', loading)
    },
    
    toggleSidebar({ commit }) {
      commit('TOGGLE_SIDEBAR')
    },
    
    setSidebarCollapsed({ commit }, collapsed) {
      commit('SET_SIDEBAR_COLLAPSED', collapsed)
    },
    
    toggleMobileMenu({ commit }) {
      commit('TOGGLE_MOBILE_MENU')
    },
    
    setMobileMenuOpen({ commit }, open) {
      commit('SET_MOBILE_MENU_OPEN', open)
    },
    
    setTheme({ commit }, theme) {
      commit('SET_THEME', theme)
    },
    
    setPageTitle({ commit }, title) {
      commit('SET_PAGE_TITLE', title)
      document.title = title ? `${title} - 技术博客` : '技术博客'
    },
    
    showNotification({ commit }, notification) {
      commit('ADD_NOTIFICATION', notification)
      
      // 自动移除通知
      if (notification.duration !== 0) {
        setTimeout(() => {
          commit('REMOVE_NOTIFICATION', notification.id)
        }, notification.duration || 3000)
      }
    },
    
    removeNotification({ commit }, id) {
      commit('REMOVE_NOTIFICATION', id)
    },
    
    clearNotifications({ commit }) {
      commit('CLEAR_NOTIFICATIONS')
    },
    
    updateScreenSize({ commit }, size) {
      commit('UPDATE_SCREEN_SIZE', size)
    },
    
    // 显示成功消息
    showSuccess({ dispatch }, message) {
      dispatch('showNotification', {
        type: 'success',
        message
      })
    },
    
    // 显示错误消息
    showError({ dispatch }, message) {
      dispatch('showNotification', {
        type: 'error',
        message,
        duration: 5000
      })
    },
    
    // 显示警告消息
    showWarning({ dispatch }, message) {
      dispatch('showNotification', {
        type: 'warning',
        message
      })
    },
    
    // 显示信息消息
    showInfo({ dispatch }, message) {
      dispatch('showNotification', {
        type: 'info',
        message
      })
    }
  },
  
  getters: {
    globalLoading: state => state.globalLoading,
    sidebarCollapsed: state => state.sidebarCollapsed,
    mobileMenuOpen: state => state.mobileMenuOpen,
    theme: state => state.theme,
    pageTitle: state => state.pageTitle,
    notifications: state => state.notifications,
    layout: state => state.layout,
    screenSize: state => state.screenSize,
    isMobile: state => state.screenSize.isMobile,
    isTablet: state => state.screenSize.isTablet,
    isDesktop: state => state.screenSize.isDesktop,
    isDarkTheme: state => state.theme === 'dark'
  }
}

export default uiModule