const state = {
  sidebarOpen: false,
  mobileMenuOpen: false,
  theme: 'light',
  loading: false,
  notifications: [],
  toasts: []
}

const mutations = {
  TOGGLE_SIDEBAR(state) {
    state.sidebarOpen = !state.sidebarOpen
  },
  
  SET_SIDEBAR_OPEN(state, isOpen) {
    state.sidebarOpen = isOpen
  },
  
  TOGGLE_MOBILE_MENU(state) {
    state.mobileMenuOpen = !state.mobileMenuOpen
  },
  
  SET_MOBILE_MENU_OPEN(state, isOpen) {
    state.mobileMenuOpen = isOpen
  },
  
  SET_THEME(state, theme) {
    state.theme = theme
  },
  
  SET_LOADING(state, loading) {
    state.loading = loading
  },
  
  ADD_NOTIFICATION(state, notification) {
    state.notifications.push({
      id: Date.now(),
      ...notification
    })
  },
  
  REMOVE_NOTIFICATION(state, id) {
    state.notifications = state.notifications.filter(n => n.id !== id)
  },
  
  CLEAR_NOTIFICATIONS(state) {
    state.notifications = []
  },
  
  ADD_TOAST(state, toast) {
    const id = Date.now()
    state.toasts.push({
      id,
      ...toast
    })
  },
  
  REMOVE_TOAST(state, id) {
    state.toasts = state.toasts.filter(t => t.id !== id)
  }
}

const actions = {
  toggleSidebar({ commit }) {
    commit('TOGGLE_SIDEBAR')
  },
  
  setSidebarOpen({ commit }, isOpen) {
    commit('SET_SIDEBAR_OPEN', isOpen)
  },
  
  toggleMobileMenu({ commit }) {
    commit('TOGGLE_MOBILE_MENU')
  },
  
  setMobileMenuOpen({ commit }, isOpen) {
    commit('SET_MOBILE_MENU_OPEN', isOpen)
  },
  
  setTheme({ commit }, theme) {
    commit('SET_THEME', theme)
    localStorage.setItem('theme', theme)
    
    // 更新文档根元素的类名
    document.documentElement.className = theme
  },
  
  loadTheme({ commit }) {
    const savedTheme = localStorage.getItem('theme') || 'light'
    commit('SET_THEME', savedTheme)
    document.documentElement.className = savedTheme
  },
  
  showNotification({ commit }, notification) {
    commit('ADD_NOTIFICATION', notification)
  },
  
  hideNotification({ commit }, id) {
    commit('REMOVE_NOTIFICATION', id)
  },
  
  clearNotifications({ commit }) {
    commit('CLEAR_NOTIFICATIONS')
  },
  
  showToast({ commit }, toast) {
    const id = Date.now()
    const toastWithId = { id, ...toast }
    commit('ADD_TOAST', toastWithId)
    
    // 自动移除toast
    setTimeout(() => {
      commit('REMOVE_TOAST', id)
    }, toast.duration || 3000)
    
    return id
  },
  
  hideToast({ commit }, id) {
    commit('REMOVE_TOAST', id)
  }
}

const getters = {
  isSidebarOpen: (state) => state.sidebarOpen,
  isMobileMenuOpen: (state) => state.mobileMenuOpen,
  currentTheme: (state) => state.theme,
  isLoading: (state) => state.loading,
  unreadNotifications: (state) => state.notifications.filter(n => !n.read),
  allToasts: (state) => state.toasts
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters
}