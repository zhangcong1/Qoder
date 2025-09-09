// import api from '@/services/api' // 禁用网络请求

const searchModule = {
  namespaced: true,
  
  state: {
    // 搜索关键词
    keyword: '',
    
    // 搜索历史
    searchHistory: JSON.parse(localStorage.getItem('searchHistory') || '[]'),
    
    // 搜索建议
    suggestions: [],
    
    // 热门搜索
    hotSearches: [],
    
    // 搜索结果
    results: [],
    
    // 搜索状态
    loading: false,
    hasMore: true,
    currentPage: 1,
    total: 0,
    
    // 搜索筛选条件
    filters: {
      category: '',
      tag: '',
      author: '',
      dateRange: '',
      sortBy: 'relevance' // relevance, time, popular
    },
    
    // 搜索结果类型统计
    resultStats: {
      articles: 0,
      users: 0,
      tags: 0
    }
  },
  
  mutations: {
    SET_KEYWORD(state, keyword) {
      state.keyword = keyword
    },
    
    ADD_TO_HISTORY(state, keyword) {
      if (!keyword || keyword.trim() === '') return
      
      // 移除重复项
      state.searchHistory = state.searchHistory.filter(item => item !== keyword)
      
      // 添加到开头
      state.searchHistory.unshift(keyword)
      
      // 限制历史记录数量
      if (state.searchHistory.length > 20) {
        state.searchHistory = state.searchHistory.slice(0, 20)
      }
      
      // 保存到localStorage
      localStorage.setItem('searchHistory', JSON.stringify(state.searchHistory))
    },
    
    CLEAR_SEARCH_HISTORY(state) {
      state.searchHistory = []
      localStorage.removeItem('searchHistory')
    },
    
    REMOVE_FROM_HISTORY(state, keyword) {
      state.searchHistory = state.searchHistory.filter(item => item !== keyword)
      localStorage.setItem('searchHistory', JSON.stringify(state.searchHistory))
    },
    
    SET_SUGGESTIONS(state, suggestions) {
      state.suggestions = suggestions
    },
    
    SET_HOT_SEARCHES(state, hotSearches) {
      state.hotSearches = hotSearches
    },
    
    SET_RESULTS(state, results) {
      state.results = results
    },
    
    APPEND_RESULTS(state, results) {
      state.results.push(...results)
    },
    
    SET_LOADING(state, loading) {
      state.loading = loading
    },
    
    SET_HAS_MORE(state, hasMore) {
      state.hasMore = hasMore
    },
    
    SET_CURRENT_PAGE(state, page) {
      state.currentPage = page
    },
    
    SET_TOTAL(state, total) {
      state.total = total
    },
    
    SET_FILTERS(state, filters) {
      state.filters = { ...state.filters, ...filters }
    },
    
    RESET_FILTERS(state) {
      state.filters = {
        category: '',
        tag: '',
        author: '',
        dateRange: '',
        sortBy: 'relevance'
      }
    },
    
    SET_RESULT_STATS(state, stats) {
      state.resultStats = stats
    },
    
    CLEAR_RESULTS(state) {
      state.results = []
      state.total = 0
      state.currentPage = 1
      state.hasMore = true
      state.resultStats = {
        articles: 0,
        users: 0,
        tags: 0
      }
    }
  },
  
  actions: {
    async search({ commit, state }, { keyword, page = 1, size = 20, reset = false }) {
      if (state.loading) return
      
      commit('SET_LOADING', true)
      
      try {
        if (reset) {
          commit('CLEAR_RESULTS')
        }
        
        // 使用本地模拟数据而不是网络请求
        const mockSearchResults = [
          {
            id: 1,
            title: 'Vue 3 + TypeScript 最佳实践指南',
            summary: '深入探讨Vue 3与TypeScript结合使用的最佳实践。',
            author: { id: 1, nickname: 'Vue技术专家' },
            category: 'frontend',
            tags: ['Vue3', 'TypeScript']
          },
          {
            id: 2,
            title: 'JavaScript 闭包与作用域',
            summary: '详细解释闭包的原理和应用场景。',
            author: { id: 4, nickname: 'JavaScript大师' },
            category: 'frontend',
            tags: ['JavaScript', '闭包']
          }
        ]
        
        // 简单的关键词过滤
        const filteredResults = keyword 
          ? mockSearchResults.filter(article => 
              article.title.includes(keyword) || 
              article.summary.includes(keyword) ||
              article.tags.some(tag => tag.includes(keyword))
            )
          : mockSearchResults
        
        const articles = filteredResults
        const total = articles.length
        const hasMore = false
        const stats = {
          articles: articles.length,
          users: 0,
          tags: 0
        }
        
        if (page === 1) {
          commit('SET_RESULTS', articles)
        } else {
          commit('APPEND_RESULTS', articles)
        }
        
        commit('SET_TOTAL', total)
        commit('SET_HAS_MORE', hasMore)
        commit('SET_CURRENT_PAGE', page)
        commit('SET_RESULT_STATS', stats)
        
        // 添加到搜索历史
        if (keyword && page === 1) {
          commit('ADD_TO_HISTORY', keyword)
        }
        
        return articles
      } catch (error) {
        console.error('搜索失败:', error)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },
    
    async fetchSuggestions({ commit }, keyword) {
      if (!keyword || keyword.length < 2) {
        commit('SET_SUGGESTIONS', [])
        return
      }
      
      try {
        // 使用本地模拟数据
        const mockSuggestions = [
          'Vue 3',
          'TypeScript',
          'JavaScript',
          'React',
          'Node.js'
        ].filter(item => item.toLowerCase().includes(keyword.toLowerCase()))
        
        commit('SET_SUGGESTIONS', mockSuggestions)
        return mockSuggestions
      } catch (error) {
        console.error('获取搜索建议失败:', error)
        commit('SET_SUGGESTIONS', [])
      }
    },
    
    async fetchHotSearches({ commit }) {
      try {
        // 使用本地模拟数据
        const hotSearches = [
          'Vue 3',
          'TypeScript',
          'JavaScript',
          'React',
          'Node.js',
          'Docker',
          '前端开发',
          '性能优化'
        ]
        
        commit('SET_HOT_SEARCHES', hotSearches)
        return hotSearches
      } catch (error) {
        console.error('获取热门搜索失败:', error)
        throw error
      }
    },
    
    setKeyword({ commit }, keyword) {
      commit('SET_KEYWORD', keyword)
    },
    
    addToHistory({ commit }, keyword) {
      commit('ADD_TO_HISTORY', keyword)
    },
    
    clearSearchHistory({ commit }) {
      commit('CLEAR_SEARCH_HISTORY')
    },
    
    removeFromHistory({ commit }, keyword) {
      commit('REMOVE_FROM_HISTORY', keyword)
    },
    
    setFilters({ commit }, filters) {
      commit('SET_FILTERS', filters)
    },
    
    resetFilters({ commit }) {
      commit('RESET_FILTERS')
    },
    
    clearResults({ commit }) {
      commit('CLEAR_RESULTS')
    },
    
    async loadMore({ dispatch, state }) {
      if (state.hasMore && !state.loading) {
        return dispatch('search', {
          keyword: state.keyword,
          page: state.currentPage + 1
        })
      }
    }
  },
  
  getters: {
    keyword: state => state.keyword,
    searchHistory: state => state.searchHistory,
    suggestions: state => state.suggestions,
    hotSearches: state => state.hotSearches,
    results: state => state.results,
    loading: state => state.loading,
    hasMore: state => state.hasMore,
    total: state => state.total,
    filters: state => state.filters,
    resultStats: state => state.resultStats,
    hasResults: state => state.results.length > 0,
    isEmpty: state => !state.loading && state.results.length === 0 && state.keyword !== ''
  }
}

export default searchModule