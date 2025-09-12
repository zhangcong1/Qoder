import { mockAPI } from '@/data/mockData'

const state = {
  userInfo: null,
  isLoggedIn: false,
  preferences: {
    theme: 'light',
    fontSize: 'medium'
  }
}

const mutations = {
  SET_USER_INFO(state, userInfo) {
    state.userInfo = userInfo
  },
  
  SET_LOGIN_STATUS(state, status) {
    state.isLoggedIn = status
  },
  
  SET_PREFERENCES(state, preferences) {
    state.preferences = { ...state.preferences, ...preferences }
  },
  
  CLEAR_USER_DATA(state) {
    state.userInfo = null
    state.isLoggedIn = false
  }
}

const actions = {
  async login({ commit }) {
    try {
      // 模拟登录请求
      const userInfo = await mockAPI.request(() => mockAPI.getUserInfo(1))
      commit('SET_USER_INFO', userInfo)
      commit('SET_LOGIN_STATUS', true)
      
      // 保存到本地存储
      localStorage.setItem('userInfo', JSON.stringify(userInfo))
      localStorage.setItem('isLoggedIn', 'true')
      
      return userInfo
    } catch (error) {
      console.error('登录失败:', error)
      throw error
    }
  },
  
  logout({ commit }) {
    commit('CLEAR_USER_DATA')
    localStorage.removeItem('userInfo')
    localStorage.removeItem('isLoggedIn')
  },
  
  loadUserFromStorage({ commit }) {
    const userInfo = localStorage.getItem('userInfo')
    const isLoggedIn = localStorage.getItem('isLoggedIn')
    
    if (userInfo && isLoggedIn === 'true') {
      commit('SET_USER_INFO', JSON.parse(userInfo))
      commit('SET_LOGIN_STATUS', true)
    }
  },
  
  updatePreferences({ commit }, preferences) {
    commit('SET_PREFERENCES', preferences)
    localStorage.setItem('userPreferences', JSON.stringify(preferences))
  },
  
  loadPreferences({ commit }) {
    const preferences = localStorage.getItem('userPreferences')
    if (preferences) {
      commit('SET_PREFERENCES', JSON.parse(preferences))
    }
  }
}

const getters = {
  isAuthenticated: (state) => state.isLoggedIn,
  currentUser: (state) => state.userInfo,
  userPreferences: (state) => state.preferences
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters
}