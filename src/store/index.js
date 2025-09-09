import Vue from 'vue'
import Vuex from 'vuex'

// 导入模块
import user from './modules/user'
import article from './modules/article'
import ui from './modules/ui'
import search from './modules/search'

Vue.use(Vuex)

const store = new Vuex.Store({
  modules: {
    user,
    article,
    ui,
    search
  },
  
  state: {
    // 全局状态
    appVersion: '1.0.0',
    isLoading: false
  },
  
  mutations: {
    SET_LOADING(state, loading) {
      state.isLoading = loading
    }
  },
  
  actions: {
    setLoading({ commit }, loading) {
      commit('SET_LOADING', loading)
    }
  },
  
  getters: {
    isLoading: state => state.isLoading
  },
  
  strict: process.env.NODE_ENV !== 'production'
})

export default store