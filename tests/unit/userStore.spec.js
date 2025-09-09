import { mutations, actions, getters } from '@/store/modules/user'

// Mock API
const mockApi = {
  login: jest.fn(),
  logout: jest.fn(),
  getUserInfo: jest.fn(),
  followUser: jest.fn(),
  unfollowUser: jest.fn()
}

jest.mock('@/services/api', () => mockApi)

describe('User Store Module', () => {
  describe('mutations', () => {
    it('SET_USER_INFO 应该正确设置用户信息', () => {
      const state = {
        userInfo: null,
        isLogin: false
      }
      
      const userInfo = {
        id: 1,
        username: 'testuser',
        nickname: '测试用户'
      }
      
      mutations.SET_USER_INFO(state, userInfo)
      
      expect(state.userInfo).toEqual(userInfo)
      expect(state.isLogin).toBe(true)
    })

    it('SET_TOKEN 应该正确设置token', () => {
      const state = { token: '' }
      const token = 'test-token-123'
      
      // Mock localStorage
      const mockSetItem = jest.fn()
      Object.defineProperty(window, 'localStorage', {
        value: { setItem: mockSetItem },
        writable: true
      })
      
      mutations.SET_TOKEN(state, token)
      
      expect(state.token).toBe(token)
      expect(mockSetItem).toHaveBeenCalledWith('token', token)
    })

    it('ADD_TO_FAVORITES 应该添加文章到收藏列表', () => {
      const state = { favorites: [1, 2] }
      
      mutations.ADD_TO_FAVORITES(state, 3)
      
      expect(state.favorites).toContain(3)
      expect(state.favorites.length).toBe(3)
    })

    it('ADD_TO_FAVORITES 不应该添加重复的文章', () => {
      const state = { favorites: [1, 2] }
      
      mutations.ADD_TO_FAVORITES(state, 2)
      
      expect(state.favorites.length).toBe(2)
      expect(state.favorites.filter(id => id === 2).length).toBe(1)
    })

    it('REMOVE_FROM_FAVORITES 应该从收藏列表移除文章', () => {
      const state = { favorites: [1, 2, 3] }
      
      mutations.REMOVE_FROM_FAVORITES(state, 2)
      
      expect(state.favorites).not.toContain(2)
      expect(state.favorites.length).toBe(2)
    })

    it('ADD_TO_HISTORY 应该正确添加阅读历史', () => {
      const state = { readHistory: [] }
      const article = {
        id: 1,
        title: '测试文章',
        cover: 'cover.jpg'
      }
      
      mutations.ADD_TO_HISTORY(state, article)
      
      expect(state.readHistory[0]).toEqual(article)
      expect(state.readHistory.length).toBe(1)
    })

    it('ADD_TO_HISTORY 应该将重复文章移到最前面', () => {
      const article1 = { id: 1, title: '文章1' }
      const article2 = { id: 2, title: '文章2' }
      const state = { readHistory: [article1, article2] }
      
      mutations.ADD_TO_HISTORY(state, article1)
      
      expect(state.readHistory[0]).toEqual(article1)
      expect(state.readHistory.length).toBe(2)
    })

    it('CLEAR_USER_DATA 应该清除所有用户数据', () => {
      const state = {
        userInfo: { id: 1 },
        isLogin: true,
        token: 'token',
        favorites: [1, 2],
        followList: [1, 2],
        readHistory: [{ id: 1 }]
      }
      
      mutations.CLEAR_USER_DATA(state)
      
      expect(state.userInfo).toBeNull()
      expect(state.isLogin).toBe(false)
      expect(state.token).toBe('')
      expect(state.favorites).toEqual([])
      expect(state.followList).toEqual([])
      expect(state.readHistory).toEqual([])
    })
  })

  describe('actions', () => {
    let commit
    let state

    beforeEach(() => {
      commit = jest.fn()
      state = {
        favorites: [],
        followList: []
      }
      
      // 清除之前的mock调用
      jest.clearAllMocks()
    })

    it('login 成功时应该设置用户信息和token', async () => {
      const userInfo = { id: 1, username: 'test' }
      const token = 'test-token'
      const credentials = { username: 'test', password: 'password' }
      
      mockApi.login.mockResolvedValue({ user: userInfo, token })
      
      const result = await actions.login({ commit }, credentials)
      
      expect(mockApi.login).toHaveBeenCalledWith(credentials)
      expect(commit).toHaveBeenCalledWith('SET_USER_INFO', userInfo)
      expect(commit).toHaveBeenCalledWith('SET_TOKEN', token)
      expect(result.success).toBe(true)
    })

    it('login 失败时应该返回错误信息', async () => {
      const error = new Error('登录失败')
      mockApi.login.mockRejectedValue(error)
      
      const result = await actions.login({ commit }, {})
      
      expect(result.success).toBe(false)
      expect(result.error).toBe('登录失败')
    })

    it('logout 应该清除用户数据', async () => {
      await actions.logout({ commit })
      
      expect(mockApi.logout).toHaveBeenCalled()
      expect(commit).toHaveBeenCalledWith('CLEAR_USER_DATA')
    })

    it('toggleFavorite 应该切换收藏状态', async () => {
      const articleId = 1
      
      // 测试添加收藏
      mockApi.addFavorite = jest.fn().mockResolvedValue()
      state.favorites = []
      
      let result = await actions.toggleFavorite({ commit, state }, articleId)
      
      expect(mockApi.addFavorite).toHaveBeenCalledWith(articleId)
      expect(commit).toHaveBeenCalledWith('ADD_TO_FAVORITES', articleId)
      expect(result).toBe(true)
      
      // 测试取消收藏
      mockApi.removeFavorite = jest.fn().mockResolvedValue()
      state.favorites = [articleId]
      jest.clearAllMocks()
      
      result = await actions.toggleFavorite({ commit, state }, articleId)
      
      expect(mockApi.removeFavorite).toHaveBeenCalledWith(articleId)
      expect(commit).toHaveBeenCalledWith('REMOVE_FROM_FAVORITES', articleId)
      expect(result).toBe(false)
    })
  })

  describe('getters', () => {
    it('isLogin 应该返回正确的登录状态', () => {
      const state = { isLogin: true }
      expect(getters.isLogin(state)).toBe(true)
      
      state.isLogin = false
      expect(getters.isLogin(state)).toBe(false)
    })

    it('isFavorited 应该正确检查收藏状态', () => {
      const state = { favorites: [1, 2, 3] }
      const isFavorited = getters.isFavorited(state)
      
      expect(isFavorited(2)).toBe(true)
      expect(isFavorited(5)).toBe(false)
    })

    it('isFollowing 应该正确检查关注状态', () => {
      const state = { followList: [1, 2, 3] }
      const isFollowing = getters.isFollowing(state)
      
      expect(isFollowing(2)).toBe(true)
      expect(isFollowing(5)).toBe(false)
    })

    it('favoritesCount 应该返回正确的收藏数量', () => {
      const state = { favorites: [1, 2, 3] }
      expect(getters.favoritesCount(state)).toBe(3)
    })
  })
})