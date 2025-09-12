import { mockAPI } from '@/data/mockData'

const state = {
  comments: [],
  loading: false,
  addingComment: false,
  pagination: {
    page: 1,
    limit: 10,
    total: 0
  },
  currentSort: 'latest'
}

const mutations = {
  SET_COMMENTS(state, comments) {
    state.comments = comments
  },
  
  ADD_COMMENT(state, comment) {
    if (comment.parentId) {
      // 这是一个回复，找到父评论并添加到其 replies 中
      const parentComment = state.comments.find(c => c.id === comment.parentId)
      if (parentComment) {
        if (!parentComment.replies) {
          parentComment.replies = []
        }
        parentComment.replies.push(comment)
      }
    } else {
      // 这是一个顶级评论，添加到列表开头
      state.comments.unshift(comment)
    }
  },
  
  UPDATE_COMMENT(state, updatedComment) {
    // 更新顶级评论
    const index = state.comments.findIndex(c => c.id === updatedComment.id)
    if (index !== -1) {
      state.comments.splice(index, 1, updatedComment)
      return
    }
    
    // 更新回复
    for (let comment of state.comments) {
      if (comment.replies) {
        const replyIndex = comment.replies.findIndex(r => r.id === updatedComment.id)
        if (replyIndex !== -1) {
          comment.replies.splice(replyIndex, 1, updatedComment)
          break
        }
      }
    }
  },
  
  DELETE_COMMENT(state, commentId) {
    // 删除顶级评论
    const index = state.comments.findIndex(c => c.id === commentId)
    if (index !== -1) {
      state.comments.splice(index, 1)
      return
    }
    
    // 删除回复
    for (let comment of state.comments) {
      if (comment.replies) {
        const replyIndex = comment.replies.findIndex(r => r.id === commentId)
        if (replyIndex !== -1) {
          comment.replies.splice(replyIndex, 1)
          break
        }
      }
    }
  },
  
  SET_LOADING(state, loading) {
    state.loading = loading
  },
  
  SET_ADDING_COMMENT(state, adding) {
    state.addingComment = adding
  },
  
  SET_PAGINATION(state, pagination) {
    state.pagination = { ...state.pagination, ...pagination }
  },
  
  SET_SORT(state, sort) {
    state.currentSort = sort
  },
  
  APPEND_COMMENTS(state, comments) {
    state.comments.push(...comments)
  }
}

const actions = {
  async fetchComments({ commit }, { articleId, params = {} }) {
    console.log('Fetching comments for article:', articleId, 'with params:', params)
    commit('SET_LOADING', true)
    try {
      const response = await mockAPI.request(() => 
        mockAPI.getComments(articleId, {
          page: params.page || 1,
          limit: params.limit || 10,
          sort: params.sort || 'latest'
        })
      )
      
      console.log('Comments response:', response)
      
      if (params.page && params.page > 1) {
        // 加载更多评论
        commit('APPEND_COMMENTS', response.data)
      } else {
        // 首次加载或刷新
        commit('SET_COMMENTS', response.data)
      }
      
      commit('SET_PAGINATION', {
        page: response.page,
        total: response.total,
        limit: response.limit
      })
      
      if (params.sort) {
        commit('SET_SORT', params.sort)
      }
      
      return response
    } catch (error) {
      console.error('获取评论失败:', error)
      throw error
    } finally {
      commit('SET_LOADING', false)
    }
  },
  
  async addComment({ commit }, commentData) {
    commit('SET_ADDING_COMMENT', true)
    try {
      const newComment = await mockAPI.request(() => mockAPI.addComment(commentData))
      commit('ADD_COMMENT', newComment)
      return newComment
    } catch (error) {
      console.error('添加评论失败:', error)
      throw error
    } finally {
      commit('SET_ADDING_COMMENT', false)
    }
  },
  
  async likeComment({ commit }, commentId) {
    try {
      const updatedComment = await mockAPI.request(() => mockAPI.likeComment(commentId))
      if (updatedComment) {
        commit('UPDATE_COMMENT', updatedComment)
      }
      return updatedComment
    } catch (error) {
      console.error('点赞评论失败:', error)
      throw error
    }
  },
  
  async deleteComment({ commit }, commentId) {
    try {
      const deletedComment = await mockAPI.request(() => mockAPI.deleteComment(commentId))
      if (deletedComment) {
        commit('DELETE_COMMENT', commentId)
      }
      return deletedComment
    } catch (error) {
      console.error('删除评论失败:', error)
      throw error
    }
  },
  
  async loadMoreComments({ state, dispatch }, articleId) {
    const nextPage = state.pagination.page + 1
    const totalPages = Math.ceil(state.pagination.total / state.pagination.limit)
    
    if (nextPage <= totalPages) {
      return await dispatch('fetchComments', {
        articleId,
        params: {
          page: nextPage,
          limit: state.pagination.limit,
          sort: state.currentSort
        }
      })
    }
    
    return null
  },
  
  async sortComments({ dispatch }, { articleId, sort }) {
    return await dispatch('fetchComments', {
      articleId,
      params: {
        page: 1,
        sort
      }
    })
  }
}

const getters = {
  commentCount: (state) => {
    let total = state.comments.length
    state.comments.forEach(comment => {
      if (comment.replies) {
        total += comment.replies.length
      }
    })
    return total
  },
  
  hasMoreComments: (state) => {
    const totalPages = Math.ceil(state.pagination.total / state.pagination.limit)
    return state.pagination.page < totalPages
  },
  
  isLoading: (state) => state.loading,
  
  isAddingComment: (state) => state.addingComment,
  
  currentSort: (state) => state.currentSort,
  
  getCommentById: (state) => (commentId) => {
    // 在顶级评论中查找
    let comment = state.comments.find(c => c.id === commentId)
    if (comment) return comment
    
    // 在回复中查找
    for (let topComment of state.comments) {
      if (topComment.replies) {
        comment = topComment.replies.find(r => r.id === commentId)
        if (comment) return comment
      }
    }
    
    return null
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters
}