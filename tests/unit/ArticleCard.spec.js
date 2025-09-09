import { shallowMount, createLocalVue } from '@vue/test-utils'
import Vuex from 'vuex'
import ArticleCard from '@/components/ArticleCard.vue'
import UserAvatar from '@/components/UserAvatar.vue'

const localVue = createLocalVue()
localVue.use(Vuex)

describe('ArticleCard.vue', () => {
  let store
  let actions
  let getters

  const mockArticle = {
    id: 1,
    title: '测试文章标题',
    summary: '这是一篇测试文章的摘要内容',
    content: '文章正文内容...',
    cover: 'https://example.com/cover.jpg',
    author: {
      id: 1,
      username: 'author',
      nickname: '作者昵称',
      avatar: 'https://example.com/avatar.jpg'
    },
    category: {
      name: 'frontend',
      label: '前端'
    },
    tags: [
      { id: 1, name: 'Vue.js' },
      { id: 2, name: 'JavaScript' }
    ],
    publishTime: '2024-01-01T00:00:00Z',
    viewCount: 1000,
    likeCount: 50,
    commentCount: 10,
    liked: false,
    collected: false
  }

  beforeEach(() => {
    actions = {
      'article/likeArticle': jest.fn(),
      'article/collectArticle': jest.fn()
    }
    
    getters = {
      'ui/isMobile': () => false,
      'user/isLogin': () => true
    }

    store = new Vuex.Store({
      actions,
      getters
    })
  })

  it('正确渲染文章信息', () => {
    const wrapper = shallowMount(ArticleCard, {
      localVue,
      store,
      propsData: {
        article: mockArticle
      },
      stubs: {
        UserAvatar
      }
    })

    expect(wrapper.find('.article-title a').text()).toBe(mockArticle.title)
    expect(wrapper.find('.article-summary').text()).toBe(mockArticle.summary)
    expect(wrapper.find('.author-name').text()).toBe(mockArticle.author.nickname)
  })

  it('正确显示文章统计数据', () => {
    const wrapper = shallowMount(ArticleCard, {
      localVue,
      store,
      propsData: {
        article: mockArticle
      },
      stubs: {
        UserAvatar
      },
      mocks: {
        $formatNumber: (num) => num.toString()
      }
    })

    const statItems = wrapper.findAll('.stat-item')
    expect(statItems.length).toBeGreaterThan(0)
    
    // 检查统计数据是否正确显示
    const statsText = wrapper.text()
    expect(statsText).toContain(mockArticle.viewCount.toString())
    expect(statsText).toContain(mockArticle.likeCount.toString())
    expect(statsText).toContain(mockArticle.commentCount.toString())
  })

  it('点击文章卡片时触发导航', async () => {
    const mockRouter = {
      push: jest.fn()
    }

    const wrapper = shallowMount(ArticleCard, {
      localVue,
      store,
      propsData: {
        article: mockArticle
      },
      stubs: {
        UserAvatar
      },
      mocks: {
        $router: mockRouter
      }
    })

    await wrapper.find('.article-card').trigger('click')
    expect(mockRouter.push).toHaveBeenCalledWith(`/post/${mockArticle.id}`)
  })

  it('点击点赞按钮时调用点赞action', async () => {
    const wrapper = shallowMount(ArticleCard, {
      localVue,
      store,
      propsData: {
        article: mockArticle
      },
      stubs: {
        UserAvatar
      }
    })

    const likeButton = wrapper.find('.stat-item.action-item')
    await likeButton.trigger('click')
    
    expect(actions['article/likeArticle']).toHaveBeenCalledWith(
      expect.any(Object),
      mockArticle.id
    )
  })

  it('根据props控制作者信息显示', () => {
    const wrapperWithAuthor = shallowMount(ArticleCard, {
      localVue,
      store,
      propsData: {
        article: mockArticle,
        showAuthor: true
      },
      stubs: {
        UserAvatar
      }
    })

    const wrapperWithoutAuthor = shallowMount(ArticleCard, {
      localVue,
      store,
      propsData: {
        article: mockArticle,
        showAuthor: false
      },
      stubs: {
        UserAvatar
      }
    })

    expect(wrapperWithAuthor.find('.author-info').exists()).toBe(true)
    expect(wrapperWithoutAuthor.find('.author-info').exists()).toBe(false)
  })

  it('在紧凑模式下隐藏文章摘要', () => {
    const normalWrapper = shallowMount(ArticleCard, {
      localVue,
      store,
      propsData: {
        article: mockArticle,
        compact: false
      },
      stubs: {
        UserAvatar
      }
    })

    const compactWrapper = shallowMount(ArticleCard, {
      localVue,
      store,
      propsData: {
        article: mockArticle,
        compact: true
      },
      stubs: {
        UserAvatar
      }
    })

    expect(normalWrapper.find('.article-summary').exists()).toBe(true)
    expect(compactWrapper.find('.article-summary').exists()).toBe(false)
  })
})