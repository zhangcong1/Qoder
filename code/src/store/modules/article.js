import { mockAPI } from '@/data/mockData'

const state = {
  articles: [],
  currentArticle: null,
  popularArticles: [],
  loading: false,
  pagination: {
    page: 1,
    limit: 10,
    total: 0
  }
}

const mutations = {
  SET_ARTICLES(state, articles) {
    state.articles = articles
  },
  
  ADD_ARTICLES(state, articles) {
    state.articles = [...state.articles, ...articles]
  },
  
  SET_CURRENT_ARTICLE(state, article) {
    state.currentArticle = article
  },
  
  SET_POPULAR_ARTICLES(state, articles) {
    state.popularArticles = articles
  },
  
  SET_LOADING(state, loading) {
    state.loading = loading
  },
  
  SET_PAGINATION(state, pagination) {
    state.pagination = { ...state.pagination, ...pagination }
  },
  
  UPDATE_ARTICLE_INTERACTION(state, { articleId, type, value }) {
    // 更新文章列表中的交互数据
    const article = state.articles.find(a => a.id === articleId)
    if (article) {
      if (type === 'like') {
        article.isLiked = value
        article.likeCount += value ? 1 : -1
      } else if (type === 'bookmark') {
        article.isBookmarked = value
        article.bookmarkCount += value ? 1 : -1
      }
    }
    
    // 更新当前文章的交互数据
    if (state.currentArticle && state.currentArticle.id === articleId) {
      if (type === 'like') {
        state.currentArticle.isLiked = value
        state.currentArticle.likeCount += value ? 1 : -1
      } else if (type === 'bookmark') {
        state.currentArticle.isBookmarked = value
        state.currentArticle.bookmarkCount += value ? 1 : -1
      }
    }
  },
  
  INCREMENT_VIEW_COUNT(state, articleId) {
    const article = state.articles.find(a => a.id === articleId)
    if (article) {
      article.viewCount += 1
    }
    
    if (state.currentArticle && state.currentArticle.id === articleId) {
      state.currentArticle.viewCount += 1
    }
  }
}

const actions = {
  async fetchArticles({ commit }, params = {}) {
    commit('SET_LOADING', true)
    try {
      const result = await mockAPI.request(() => mockAPI.getArticles(params))
      
      if (params.page && params.page > 1) {
        commit('ADD_ARTICLES', result.data)
      } else {
        commit('SET_ARTICLES', result.data)
      }
      
      commit('SET_PAGINATION', {
        page: result.page,
        limit: result.limit,
        total: result.total
      })
      
      return result
    } catch (error) {
      console.error('获取文章列表失败:', error)
      throw error
    } finally {
      commit('SET_LOADING', false)
    }
  },
  
  async fetchArticleDetail({ commit }, id) {
    commit('SET_LOADING', true)
    try {
      const article = await mockAPI.request(() => mockAPI.getArticleDetail(id))
      commit('SET_CURRENT_ARTICLE', article)
      
      // 增加浏览量
      if (article) {
        commit('INCREMENT_VIEW_COUNT', article.id)
      }
      
      return article
    } catch (error) {
      console.error('获取文章详情失败:', error)
      throw error
    } finally {
      commit('SET_LOADING', false)
    }
  },
  
  async fetchPopularArticles({ commit }, limit = 5) {
    try {
      const articles = await mockAPI.request(() => mockAPI.getPopularArticles(limit))
      commit('SET_POPULAR_ARTICLES', articles)
      return articles
    } catch (error) {
      console.error('获取热门文章失败:', error)
      throw error
    }
  },
  
  async fetchArticlesByCategory({ commit }, { categorySlug, params = {} }) {
    commit('SET_LOADING', true)
    try {
      const result = await mockAPI.request(() => 
        mockAPI.getArticles({ ...params, category: categorySlug })
      )
      
      if (params.page && params.page > 1) {
        commit('ADD_ARTICLES', result.data)
      } else {
        commit('SET_ARTICLES', result.data)
      }
      
      commit('SET_PAGINATION', {
        page: result.page,
        limit: result.limit,
        total: result.total
      })
      
      return result
    } catch (error) {
      console.error('获取分类文章失败:', error)
      throw error
    } finally {
      commit('SET_LOADING', false)
    }
  },
  
  async fetchArticlesByTag({ commit }, { tagName, params = {} }) {
    commit('SET_LOADING', true)
    try {
      const result = await mockAPI.request(() => 
        mockAPI.getArticles({ ...params, tag: tagName })
      )
      
      if (params.page && params.page > 1) {
        commit('ADD_ARTICLES', result.data)
      } else {
        commit('SET_ARTICLES', result.data)
      }
      
      commit('SET_PAGINATION', {
        page: result.page,
        limit: result.limit,
        total: result.total
      })
      
      return result
    } catch (error) {
      console.error('获取标签文章失败:', error)
      throw error
    } finally {
      commit('SET_LOADING', false)
    }
  },
  
  toggleLike({ commit, state }, articleId) {
    // 模拟点赞/取消点赞
    const currentArticle = state.currentArticle
    const article = state.articles.find(a => a.id === articleId)
    const isLiked = (currentArticle && currentArticle.id === articleId) 
      ? !currentArticle.isLiked 
      : article ? !article.isLiked : false
    
    commit('UPDATE_ARTICLE_INTERACTION', {
      articleId,
      type: 'like',
      value: isLiked
    })
    
    return isLiked
  },
  
  toggleBookmark({ commit, state }, articleId) {
    // 模拟收藏/取消收藏
    const currentArticle = state.currentArticle
    const article = state.articles.find(a => a.id === articleId)
    const isBookmarked = (currentArticle && currentArticle.id === articleId) 
      ? !currentArticle.isBookmarked 
      : article ? !article.isBookmarked : false
    
    commit('UPDATE_ARTICLE_INTERACTION', {
      articleId,
      type: 'bookmark',
      value: isBookmarked
    })
    
    return isBookmarked
  }
}

const getters = {
  filteredArticles: (state) => (filters = {}) => {
    let articles = state.articles
    
    if (filters.category) {
      articles = articles.filter(article => 
        article.category.slug === filters.category
      )
    }
    
    if (filters.tag) {
      articles = articles.filter(article => 
        article.tags.includes(filters.tag)
      )
    }
    
    if (filters.author) {
      articles = articles.filter(article => 
        article.author.name === filters.author
      )
    }
    
    return articles
  },
  
  getArticleById: (state) => (id) => {
    return state.articles.find(article => article.id === id) || 
           (state.currentArticle && state.currentArticle.id === id ? state.currentArticle : null)
  },
  
  hasMoreArticles: (state) => {
    return state.articles.length < state.pagination.total
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters
}