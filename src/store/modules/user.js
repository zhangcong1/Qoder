// import api from '@/services/api' // 禁用网络请求

const userModule = {
  namespaced: true,
  
  state: {
    userInfo: null,
    isLogin: false,
    token: localStorage.getItem('token') || '',
    followList: [],
    favorites: [],
    readHistory: [],
    profile: {
      avatar: '',
      nickname: '',
      bio: '',
      followersCount: 0,
      followingCount: 0,
      articlesCount: 0
    }
  },
  
  mutations: {
    SET_USER_INFO(state, userInfo) {
      state.userInfo = userInfo
      state.isLogin = !!userInfo
    },
    
    SET_TOKEN(state, token) {
      state.token = token
      if (token) {
        localStorage.setItem('token', token)
      } else {
        localStorage.removeItem('token')
      }
    },
    
    SET_PROFILE(state, profile) {
      state.profile = { ...state.profile, ...profile }
    },
    
    ADD_TO_FAVORITES(state, articleId) {
      if (!state.favorites.includes(articleId)) {
        state.favorites.push(articleId)
      }
    },
    
    REMOVE_FROM_FAVORITES(state, articleId) {
      const index = state.favorites.indexOf(articleId)
      if (index > -1) {
        state.favorites.splice(index, 1)
      }
    },
    
    ADD_TO_FOLLOW(state, userId) {
      if (!state.followList.includes(userId)) {
        state.followList.push(userId)
      }
    },
    
    REMOVE_FROM_FOLLOW(state, userId) {
      const index = state.followList.indexOf(userId)
      if (index > -1) {
        state.followList.splice(index, 1)
      }
    },
    
    ADD_TO_HISTORY(state, article) {
      // 移除重复的文章
      state.readHistory = state.readHistory.filter(item => item.id !== article.id)
      // 添加到历史记录开头
      state.readHistory.unshift(article)
      // 限制历史记录数量
      if (state.readHistory.length > 100) {
        state.readHistory = state.readHistory.slice(0, 100)
      }
    },
    
    CLEAR_USER_DATA(state) {
      state.userInfo = null
      state.isLogin = false
      state.token = ''
      state.followList = []
      state.favorites = []
      state.readHistory = []
      state.profile = {
        avatar: '',
        nickname: '',
        bio: '',
        followersCount: 0,
        followingCount: 0,
        articlesCount: 0
      }
    }
  },
  
  actions: {
    async login({ commit }, credentials) {
      try {
        // 使用本地模拟数据而不是网络请求
        const mockUser = {
          id: 1,
          username: credentials.username || 'demo_user',
          nickname: '演示用户',
          email: 'demo@example.com',
          avatar: '/images/avatar1.jpg',
          bio: '这是一个演示账户',
          followersCount: 123,
          followingCount: 45,
          articlesCount: 12
        }
        const mockToken = 'mock-jwt-token-' + Date.now()
        
        commit('SET_USER_INFO', mockUser)
        commit('SET_TOKEN', mockToken)
        commit('SET_PROFILE', mockUser)
        
        return { success: true, user: mockUser }
      } catch (error) {
        console.error('登录失败:', error)
        return { success: false, error: error.message }
      }
    },
    
    async logout({ commit }) {
      try {
        // 本地清理，不需要网络请求
        // await api.logout()
      } catch (error) {
        console.error('登出错误:', error)
      } finally {
        commit('CLEAR_USER_DATA')
      }
    },
    
    async fetchUserInfo({ commit }) {
      try {
        // 使用本地模拟数据
        const mockUserInfo = {
          id: 1,
          username: 'demo_user',
          nickname: '演示用户',
          email: 'demo@example.com',
          avatar: '/images/avatar1.jpg',
          bio: '这是一个演示账户',
          followersCount: 123,
          followingCount: 45,
          articlesCount: 12
        }
        
        commit('SET_USER_INFO', mockUserInfo)
        commit('SET_PROFILE', mockUserInfo)
        return mockUserInfo
      } catch (error) {
        console.error('获取用户信息失败:', error)
        throw error
      }
    },
    
    async updateProfile({ commit }, profileData) {
      try {
        // 使用本地模拟更新
        const updatedProfile = { ...profileData }
        commit('SET_PROFILE', updatedProfile)
        return updatedProfile
      } catch (error) {
        console.error('更新用户信息失败:', error)
        throw error
      }
    },
    
    async toggleFavorite({ commit, state }, articleId) {
      try {
        const isFavorited = state.favorites.includes(articleId)
        
        if (isFavorited) {
          // 本地移除收藏，不需要网络请求
          commit('REMOVE_FROM_FAVORITES', articleId)
        } else {
          // 本地添加收藏，不需要网络请求
          commit('ADD_TO_FAVORITES', articleId)
        }
        
        return !isFavorited
      } catch (error) {
        console.error('切换收藏状态失败:', error)
        throw error
      }
    },
    
    async toggleFollow({ commit, state }, userId) {
      try {
        const isFollowing = state.followList.includes(userId)
        
        if (isFollowing) {
          // 本地取消关注，不需要网络请求
          commit('REMOVE_FROM_FOLLOW', userId)
        } else {
          // 本地关注，不需要网络请求
          commit('ADD_TO_FOLLOW', userId)
        }
        
        return !isFollowing
      } catch (error) {
        console.error('切换关注状态失败:', error)
        throw error
      }
    }
  },
  
  getters: {
    isLogin: state => state.isLogin,
    userInfo: state => state.userInfo,
    profile: state => state.profile,
    isFavorited: state => articleId => {
      if (!articleId || !state.favorites) return false
      return state.favorites.includes(articleId)
    },
    isFollowing: state => userId => {
      if (!userId || !state.followList) return false
      return state.followList.includes(userId)
    },
    favoritesCount: state => state.favorites ? state.favorites.length : 0,
    followingCount: state => state.followList ? state.followList.length : 0
  }
}

export default userModule