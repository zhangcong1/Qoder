import { mockAPI } from '@/data/mockData'

const state = {
  searchResults: [],
  searchKeyword: '',
  searchHistory: [],
  suggestions: [],
  loading: false,
  pagination: {
    page: 1,
    limit: 10,
    total: 0
  }
}

const mutations = {
  SET_SEARCH_RESULTS(state, results) {
    state.searchResults = results
  },
  
  ADD_SEARCH_RESULTS(state, results) {
    state.searchResults = [...state.searchResults, ...results]
  },
  
  SET_SEARCH_KEYWORD(state, keyword) {
    state.searchKeyword = keyword
  },
  
  SET_SUGGESTIONS(state, suggestions) {
    state.suggestions = suggestions
  },
  
  ADD_TO_HISTORY(state, keyword) {
    if (keyword && !state.searchHistory.includes(keyword)) {
      state.searchHistory.unshift(keyword)
      // 保持历史记录最多10条
      if (state.searchHistory.length > 10) {
        state.searchHistory.pop()
      }
    }
  },
  
  CLEAR_SEARCH_HISTORY(state) {
    state.searchHistory = []
  },
  
  SET_LOADING(state, loading) {
    state.loading = loading
  },
  
  SET_PAGINATION(state, pagination) {
    state.pagination = { ...state.pagination, ...pagination }
  },
  
  CLEAR_SEARCH_RESULTS(state) {
    state.searchResults = []
    state.searchKeyword = ''
    state.pagination = {
      page: 1,
      limit: 10,
      total: 0
    }
  }
}

const actions = {
  async performSearch({ commit }, { keyword, params = {} }) {
    if (!keyword.trim()) return
    
    commit('SET_LOADING', true)
    commit('SET_SEARCH_KEYWORD', keyword)
    
    try {
      const result = await mockAPI.request(() => 
        mockAPI.searchArticles(keyword, params)
      )
      
      if (params.page && params.page > 1) {
        commit('ADD_SEARCH_RESULTS', result.data)
      } else {
        commit('SET_SEARCH_RESULTS', result.data)
      }
      
      commit('SET_PAGINATION', {
        page: result.page,
        limit: result.limit,
        total: result.total
      })
      
      // 添加到搜索历史
      commit('ADD_TO_HISTORY', keyword)
      
      return result
    } catch (error) {
      console.error('搜索失败:', error)
      throw error
    } finally {
      commit('SET_LOADING', false)
    }
  },
  
  async fetchSearchSuggestions({ commit }, keyword) {
    if (!keyword.trim()) {
      commit('SET_SUGGESTIONS', [])
      return
    }
    
    try {
      // 模拟搜索建议
      const result = await mockAPI.request(() => mockAPI.searchArticles(keyword, { limit: 5 }))
      const suggestions = result.data.map(article => ({
        type: 'article',
        title: article.title,
        id: article.id
      }))
      
      commit('SET_SUGGESTIONS', suggestions)
      return suggestions
    } catch (error) {
      console.error('获取搜索建议失败:', error)
      commit('SET_SUGGESTIONS', [])
    }
  },
  
  clearSearch({ commit }) {
    commit('CLEAR_SEARCH_RESULTS')
    commit('SET_SUGGESTIONS', [])
  },
  
  clearSearchHistory({ commit }) {
    commit('CLEAR_SEARCH_HISTORY')
    localStorage.removeItem('searchHistory')
  },
  
  loadSearchHistory({ commit }) {
    const history = localStorage.getItem('searchHistory')
    if (history) {
      const parsedHistory = JSON.parse(history)
      parsedHistory.forEach(keyword => {
        commit('ADD_TO_HISTORY', keyword)
      })
    }
  },
  
  saveSearchHistory({ state }) {
    localStorage.setItem('searchHistory', JSON.stringify(state.searchHistory))
  }
}

const getters = {
  hasSearchResults: (state) => state.searchResults.length > 0,
  
  hasMoreResults: (state) => {
    return state.searchResults.length < state.pagination.total
  },
  
  recentSearches: (state) => state.searchHistory.slice(0, 5)
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters
}