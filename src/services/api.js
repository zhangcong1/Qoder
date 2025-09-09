// 所有网络请求已被禁用，改为使用本地模拟数据
// 这个文件不再执行任何网络请求，避免"网络连接失败"错误

// import axios from 'axios'
// import router from '@/router'
// import store from '@/store'

// 模拟API客户端，所有方法都返回模拟数据
const mockApiClient = {
  // 模拟请求拦截器（不执行任何操作）
  interceptors: {
    request: {
      use: () => {}
    },
    response: {
      use: () => {}
    }
  }
}

// 模拟API方法，所有方法都返回本地数据
const api = {
  // ==================== 用户相关API ====================
  
  // 用户登录
  login: (credentials) => Promise.resolve({
    user: {
      id: 1,
      username: credentials.username || 'demo_user',
      nickname: '演示用户',
      email: 'demo@example.com'
    },
    token: 'mock-token-' + Date.now()
  }),
  
  // 用户注册
  register: (userData) => Promise.resolve({
    user: userData,
    token: 'mock-token-' + Date.now()
  }),
  
  // 用户登出
  logout: () => Promise.resolve({}),
  
  // 获取用户信息
  getUserInfo: () => Promise.resolve({
    id: 1,
    username: 'demo_user',
    nickname: '演示用户',
    email: 'demo@example.com'
  }),
  
  // 其他所有API方法都返回空的Promise
  updateUserInfo: () => Promise.resolve({}),
  followUser: () => Promise.resolve({}),
  unfollowUser: () => Promise.resolve({}),
  getUserArticles: () => Promise.resolve([]),
  getUserFavorites: () => Promise.resolve([]),
  getUserFollowing: () => Promise.resolve([]),
  getUserFollowers: () => Promise.resolve([]),
  
  // ==================== 文章相关API ====================
  getArticles: () => Promise.resolve([]),
  getArticleDetail: () => Promise.resolve({}),
  getCategoryArticles: () => Promise.resolve([]),
  getTagArticles: () => Promise.resolve([]),
  likeArticle: () => Promise.resolve({}),
  unlikeArticle: () => Promise.resolve({}),
  collectArticle: () => Promise.resolve({}),
  uncollectArticle: () => Promise.resolve({}),
  addFavorite: () => Promise.resolve({}),
  removeFavorite: () => Promise.resolve({}),
  createArticle: () => Promise.resolve({}),
  updateArticle: () => Promise.resolve({}),
  deleteArticle: () => Promise.resolve({}),
  getArticleComments: () => Promise.resolve([]),
  addComment: () => Promise.resolve({}),
  deleteComment: () => Promise.resolve({}),
  likeComment: () => Promise.resolve({}),
  
  // ==================== 搜索相关API ====================
  searchArticles: () => Promise.resolve({ articles: [], total: 0 }),
  searchUsers: () => Promise.resolve([]),
  getSearchSuggestions: () => Promise.resolve([]),
  getHotSearches: () => Promise.resolve([]),
  
  // ==================== 标签和分类API ====================
  getHotTags: () => Promise.resolve([]),
  getAllTags: () => Promise.resolve([]),
  getCategories: () => Promise.resolve([]),
  
  // ==================== 推荐相关API ====================
  getRecommendArticles: () => Promise.resolve([]),
  getRecommendAuthors: () => Promise.resolve([]),
  
  // ==================== 统计相关API ====================
  getSiteStats: () => Promise.resolve({}),
  getUserStats: () => Promise.resolve({}),
  
  // ==================== 其他API ====================
  uploadImage: () => Promise.resolve({ url: '/images/placeholder.jpg' }),
  uploadAvatar: () => Promise.resolve({ url: '/images/avatar-placeholder.jpg' }),
  getAds: () => Promise.resolve([]),
  report: () => Promise.resolve({})
}

// 导出模拟API，确保不会触发任何网络请求
export default api