import { mockAPI } from '@/data/mockData'

const state = {
  categories: [],
  selectedCategory: null,
  tags: [],
  loading: false
}

const mutations = {
  SET_CATEGORIES(state, categories) {
    state.categories = categories
  },
  
  SET_SELECTED_CATEGORY(state, category) {
    state.selectedCategory = category
  },
  
  SET_TAGS(state, tags) {
    state.tags = tags
  },
  
  SET_LOADING(state, loading) {
    state.loading = loading
  }
}

const actions = {
  async fetchCategories({ commit }) {
    commit('SET_LOADING', true)
    try {
      const categories = await mockAPI.request(() => mockAPI.getCategories())
      commit('SET_CATEGORIES', categories)
      return categories
    } catch (error) {
      console.error('获取分类列表失败:', error)
      throw error
    } finally {
      commit('SET_LOADING', false)
    }
  },
  
  async fetchTags({ commit }) {
    try {
      const tags = await mockAPI.request(() => mockAPI.getTags())
      commit('SET_TAGS', tags)
      return tags
    } catch (error) {
      console.error('获取标签列表失败:', error)
      throw error
    }
  },
  
  selectCategory({ commit }, category) {
    commit('SET_SELECTED_CATEGORY', category)
  },
  
  clearSelectedCategory({ commit }) {
    commit('SET_SELECTED_CATEGORY', null)
  }
}

const getters = {
  getCategoryBySlug: (state) => (slug) => {
    return state.categories.find(category => category.slug === slug)
  },
  
  getCategoryById: (state) => (id) => {
    return state.categories.find(category => category.id === id)
  },
  
  popularTags: (state) => {
    // 返回前10个热门标签
    return state.tags.slice(0, 10)
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters
}