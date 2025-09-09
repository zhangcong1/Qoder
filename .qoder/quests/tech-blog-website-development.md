# 技术博客网站前端功能设计文档

## 1. 项目概述

基于现有Vue 2.6.14项目，开发一个类似稀土掘金的技术博客网站前端应用。项目专注于前端界面交互实现，提供完整的技术文章阅读、用户互动、内容管理等功能。

### 目标用户
- 技术开发者和工程师
- 技术文章作者和博主
- 技术学习者和爱好者

### 核心价值
- 提供优质的技术文章阅读体验
- 构建活跃的技术社区互动平台
- 支持多样化的内容展示形式

## 2. 技术栈与依赖

### 核心框架
- **Vue.js 2.6.14** - 主框架
- **Vue CLI 5.0** - 构建工具
- **Vue Router** - 路由管理（需新增）
- **Vuex** - 状态管理（需新增）

### UI组件库
- **Element UI** 或 **Ant Design Vue** - 基础组件库
- **Vue Infinite Loading** - 无限滚动加载
- **Vue LazyLoad** - 图片懒加载

### 工具库
- **Axios** - HTTP请求库
- **Day.js** - 日期处理
- **Highlight.js** - 代码高亮
- **Markdown-it** - Markdown解析
- **Vue Virtual Scroll List** - 虚拟滚动

## 3. 组件架构

### 3.1 组件层次结构

```mermaid
graph TD
    A[App.vue] --> B[Layout布局组件]
    B --> C[Header导航栏]
    B --> D[Main内容区]
    B --> E[Footer底部]
    
    C --> F[Logo]
    C --> G[导航菜单]
    C --> H[搜索框]
    C --> I[用户头像/登录]
    
    D --> J[首页推荐]
    D --> K[分类页面]
    D --> L[文章详情]
    D --> M[用户中心]
    D --> N[写文章]
    
    J --> O[文章列表]
    J --> P[侧边栏]
    
    O --> Q[文章卡片]
    P --> R[热门标签]
    P --> S[推荐作者]
    P --> T[广告位]
```

### 3.2 主要组件定义

#### AppLayout.vue - 主布局组件
```vue
<template>
  <div class="app-layout">
    <AppHeader />
    <main class="main-content">
      <router-view />
    </main>
    <AppFooter />
  </div>
</template>
```

#### AppHeader.vue - 导航栏组件
- **功能**: 顶部导航、搜索、用户登录状态
- **Props**: 无
- **State**: 
  - searchKeyword: 搜索关键词
  - userInfo: 用户信息
  - isLogin: 登录状态

#### ArticleCard.vue - 文章卡片组件
- **功能**: 展示文章摘要信息
- **Props**:
  - article: 文章数据对象
  - showAuthor: 是否显示作者信息
- **Events**:
  - @click: 点击跳转文章详情
  - @like: 点赞操作
  - @collect: 收藏操作

#### ArticleList.vue - 文章列表组件
- **功能**: 文章列表展示和分页
- **Props**:
  - category: 分类筛选
  - tag: 标签筛选
- **State**:
  - articles: 文章列表数据
  - loading: 加载状态
  - hasMore: 是否有更多数据

### 3.3 组件使用示例

```vue
<!-- 首页使用文章列表 -->
<ArticleList 
  :category="selectedCategory"
  :tag="selectedTag"
  @load-more="handleLoadMore"
/>

<!-- 文章卡片在列表中的使用 -->
<ArticleCard
  v-for="article in articles"
  :key="article.id"
  :article="article"
  :show-author="true"
  @click="navigateToDetail"
  @like="handleLike"
/>
```

## 4. 路由与导航

### 4.1 路由配置

```javascript
const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: { title: '首页' }
  },
  {
    path: '/post/:id',
    name: 'PostDetail',
    component: PostDetail,
    meta: { title: '文章详情' }
  },
  {
    path: '/category/:name',
    name: 'Category',
    component: Category,
    meta: { title: '分类' }
  },
  {
    path: '/tag/:name',
    name: 'Tag',
    component: Tag,
    meta: { title: '标签' }
  },
  {
    path: '/user/:id',
    name: 'UserProfile',
    component: UserProfile,
    meta: { title: '用户主页' }
  },
  {
    path: '/write',
    name: 'WritePost',
    component: WritePost,
    meta: { title: '写文章', requiresAuth: true }
  },
  {
    path: '/search',
    name: 'Search',
    component: Search,
    meta: { title: '搜索结果' }
  }
]
```

### 4.2 导航结构

```mermaid
graph LR
    A[首页] --> B[前端]
    A --> C[后端]
    A --> D[移动开发]
    A --> E[人工智能]
    A --> F[开发工具]
    A --> G[代码人生]
    A --> H[阅读]
    
    I[用户中心] --> J[我的文章]
    I --> K[我的收藏]
    I --> L[我的关注]
    I --> M[个人设置]
```

## 5. 样式策略

### 5.1 设计系统

#### 色彩方案
```css
:root {
  /* 主色调 */
  --primary-color: #007fff;
  --primary-hover: #005ce6;
  
  /* 文本颜色 */
  --text-primary: #1d2129;
  --text-secondary: #4e5969;
  --text-tertiary: #86909c;
  
  /* 背景颜色 */
  --bg-primary: #ffffff;
  --bg-secondary: #f7f8fa;
  --bg-tertiary: #f2f3f5;
  
  /* 边框颜色 */
  --border-light: #e4e6ea;
  --border-dark: #c9cdd4;
}
```

#### 字体系统
```css
/* 字体大小 */
--font-size-xs: 12px;
--font-size-sm: 14px;
--font-size-base: 16px;
--font-size-lg: 18px;
--font-size-xl: 20px;
--font-size-2xl: 24px;

/* 行高 */
--line-height-tight: 1.2;
--line-height-normal: 1.5;
--line-height-relaxed: 1.75;
```

#### 间距系统
```css
/* 间距规范 */
--spacing-xs: 4px;
--spacing-sm: 8px;
--spacing-md: 16px;
--spacing-lg: 24px;
--spacing-xl: 32px;
--spacing-2xl: 48px;
```

### 5.2 响应式设计

```css
/* 断点定义 */
$breakpoints: (
  mobile: 768px,
  tablet: 1024px,
  desktop: 1200px,
  wide: 1440px
);

/* 响应式mixins */
@mixin mobile {
  @media (max-width: 767px) { @content; }
}

@mixin tablet {
  @media (min-width: 768px) and (max-width: 1023px) { @content; }
}

@mixin desktop {
  @media (min-width: 1024px) { @content; }
}
```

## 6. 状态管理

### 6.1 Vuex Store结构

```javascript
// store/index.js
const store = new Vuex.Store({
  modules: {
    user: userModule,      // 用户相关状态
    article: articleModule, // 文章相关状态
    ui: uiModule,          // UI状态管理
    search: searchModule   // 搜索状态
  }
})
```

### 6.2 用户模块 (user)

```javascript
// store/modules/user.js
const userModule = {
  namespaced: true,
  state: {
    userInfo: null,
    isLogin: false,
    followList: [],
    favorites: [],
    readHistory: []
  },
  
  mutations: {
    SET_USER_INFO(state, userInfo) {
      state.userInfo = userInfo
      state.isLogin = !!userInfo
    },
    ADD_TO_FAVORITES(state, articleId) {
      state.favorites.push(articleId)
    },
    REMOVE_FROM_FAVORITES(state, articleId) {
      const index = state.favorites.indexOf(articleId)
      if (index > -1) state.favorites.splice(index, 1)
    }
  },
  
  actions: {
    async login({ commit }, credentials) {
      // 登录逻辑
    },
    async logout({ commit }) {
      // 登出逻辑
    }
  }
}
```

### 6.3 文章模块 (article)

```javascript
// store/modules/article.js
const articleModule = {
  namespaced: true,
  state: {
    homeArticles: [],
    categoryArticles: {},
    currentArticle: null,
    hotTags: [],
    loading: false
  },
  
  mutations: {
    SET_HOME_ARTICLES(state, articles) {
      state.homeArticles = articles
    },
    APPEND_HOME_ARTICLES(state, articles) {
      state.homeArticles.push(...articles)
    },
    SET_CURRENT_ARTICLE(state, article) {
      state.currentArticle = article
    },
    SET_LOADING(state, loading) {
      state.loading = loading
    }
  },
  
  actions: {
    async fetchHomeArticles({ commit }, { page = 1, size = 20 }) {
      commit('SET_LOADING', true)
      try {
        // API调用逻辑
        const articles = await api.getHomeArticles({ page, size })
        if (page === 1) {
          commit('SET_HOME_ARTICLES', articles)
        } else {
          commit('APPEND_HOME_ARTICLES', articles)
        }
      } finally {
        commit('SET_LOADING', false)
      }
    }
  }
}
```

## 7. API集成层

### 7.1 API Service结构

```javascript
// services/api.js
import axios from 'axios'

const apiClient = axios.create({
  baseURL: process.env.VUE_APP_API_BASE_URL,
  timeout: 10000
})

// 请求拦截器
apiClient.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// 响应拦截器
apiClient.interceptors.response.use(
  response => response.data,
  error => {
    // 错误处理逻辑
    return Promise.reject(error)
  }
)

export default {
  // 文章相关API
  getArticles: (params) => apiClient.get('/articles', { params }),
  getArticleDetail: (id) => apiClient.get(`/articles/${id}`),
  likeArticle: (id) => apiClient.post(`/articles/${id}/like`),
  collectArticle: (id) => apiClient.post(`/articles/${id}/collect`),
  
  // 用户相关API
  getUserInfo: () => apiClient.get('/user/profile'),
  updateUserInfo: (data) => apiClient.put('/user/profile', data),
  
  // 搜索API
  searchArticles: (keyword, params) => apiClient.get('/search', { 
    params: { q: keyword, ...params } 
  })
}
```

### 7.2 数据流架构

```mermaid
sequenceDiagram
    participant U as 用户
    participant C as Vue组件
    participant S as Vuex Store
    participant A as API Service
    participant B as 后端API
    
    U->>C: 用户操作（点击、滚动等）
    C->>S: dispatch action
    S->>A: 调用API方法
    A->>B: 发送HTTP请求
    B-->>A: 返回数据
    A-->>S: 处理后的数据
    S->>S: commit mutation更新state
    S-->>C: state变化触发重新渲染
    C-->>U: 更新UI显示
```

## 8. 核心页面架构

### 8.1 首页 (Home.vue)

```vue
<template>
  <div class="home-page">
    <!-- 顶部导航标签 -->
    <div class="nav-tabs">
      <div class="tabs-container">
        <button 
          v-for="tab in navTabs" 
          :key="tab.value"
          :class="['tab-item', { active: activeTab === tab.value }]"
          @click="switchTab(tab.value)"
        >
          {{ tab.label }}
        </button>
      </div>
    </div>
    
    <!-- 主要内容区域 -->
    <div class="main-content">
      <!-- 左侧文章列表 -->
      <div class="content-left">
        <ArticleList 
          :articles="articles"
          :loading="loading"
          @load-more="loadMoreArticles"
        />
      </div>
      
      <!-- 右侧边栏 -->
      <div class="content-right">
        <AuthorRecommend />
        <HotTags />
        <AdBanner />
      </div>
    </div>
  </div>
</template>
```

**组件状态管理：**
- activeTab: 当前激活的导航标签
- articles: 文章列表数据
- loading: 加载状态
- hasMore: 是否还有更多数据

### 8.2 文章详情页 (PostDetail.vue)

```vue
<template>
  <div class="post-detail">
    <!-- 文章头部信息 -->
    <div class="post-header">
      <h1 class="post-title">{{ article.title }}</h1>
      <div class="post-meta">
        <UserAvatar :user="article.author" />
        <div class="meta-info">
          <span class="author-name">{{ article.author.name }}</span>
          <span class="publish-time">{{ formatTime(article.publishTime) }}</span>
        </div>
      </div>
    </div>
    
    <!-- 文章内容 -->
    <div class="post-content">
      <div class="article-body" v-html="article.content"></div>
    </div>
    
    <!-- 互动区域 -->
    <div class="post-actions">
      <ActionButton 
        icon="like" 
        :count="article.likeCount"
        :active="isLiked"
        @click="toggleLike"
      />
      <ActionButton 
        icon="comment" 
        :count="article.commentCount"
        @click="scrollToComments"
      />
      <ActionButton 
        icon="collect" 
        :count="article.collectCount"
        :active="isCollected"
        @click="toggleCollect"
      />
    </div>
    
    <!-- 评论区 -->
    <div class="comments-section">
      <CommentList :article-id="article.id" />
    </div>
  </div>
</template>
```

### 8.3 用户中心页面结构

```mermaid
graph TD
    A[用户中心] --> B[个人信息展示]
    A --> C[内容标签页]
    
    B --> D[头像和基本信息]
    B --> E[关注/粉丝数据]
    B --> F[个人简介]
    
    C --> G[我的文章]
    C --> H[我的收藏]
    C --> I[我的关注]
    C --> J[阅读历史]
    
    G --> K[文章列表]
    H --> L[收藏文章列表]
    I --> M[关注用户列表]
    J --> N[历史记录列表]
```

## 9. 测试策略

### 9.1 单元测试

#### 组件测试框架
```javascript
// tests/unit/components/ArticleCard.spec.js
import { shallowMount } from '@vue/test-utils'
import ArticleCard from '@/components/ArticleCard.vue'

describe('ArticleCard.vue', () => {
  const mockArticle = {
    id: 1,
    title: '测试文章标题',
    summary: '测试文章摘要',
    author: { name: '测试作者', avatar: '' },
    publishTime: '2023-01-01',
    likeCount: 100,
    commentCount: 50
  }
  
  it('正确渲染文章信息', () => {
    const wrapper = shallowMount(ArticleCard, {
      propsData: { article: mockArticle }
    })
    
    expect(wrapper.find('.article-title').text()).toBe(mockArticle.title)
    expect(wrapper.find('.article-summary').text()).toBe(mockArticle.summary)
    expect(wrapper.find('.author-name').text()).toBe(mockArticle.author.name)
  })
  
  it('点击文章卡片触发跳转事件', async () => {
    const wrapper = shallowMount(ArticleCard, {
      propsData: { article: mockArticle }
    })
    
    await wrapper.find('.article-card').trigger('click')
    expect(wrapper.emitted().click).toBeTruthy()
    expect(wrapper.emitted().click[0]).toEqual([mockArticle.id])
  })
})
```

#### Vuex测试
```javascript
// tests/unit/store/user.spec.js
import { mutations, actions } from '@/store/modules/user'

describe('user module', () => {
  describe('mutations', () => {
    it('SET_USER_INFO', () => {
      const state = { userInfo: null, isLogin: false }
      const userInfo = { id: 1, name: '测试用户' }
      
      mutations.SET_USER_INFO(state, userInfo)
      
      expect(state.userInfo).toEqual(userInfo)
      expect(state.isLogin).toBe(true)
    })
  })
  
  describe('actions', () => {
    it('login success', async () => {
      const commit = jest.fn()
      const credentials = { username: 'test', password: 'password' }
      
      // Mock API response
      const mockResponse = { id: 1, name: '测试用户', token: 'mock-token' }
      jest.spyOn(api, 'login').mockResolvedValue(mockResponse)
      
      await actions.login({ commit }, credentials)
      
      expect(commit).toHaveBeenCalledWith('SET_USER_INFO', mockResponse)
    })
  })
})
```

### 9.2 端到端测试

#### Cypress测试示例
```javascript
// cypress/integration/home.spec.js
describe('首页功能测试', () => {
  beforeEach(() => {
    cy.visit('/')
  })
  
  it('加载首页并显示文章列表', () => {
    cy.get('[data-cy=article-list]').should('exist')
    cy.get('[data-cy=article-card]').should('have.length.at.least', 1)
  })
  
  it('点击文章跳转到详情页', () => {
    cy.get('[data-cy=article-card]').first().click()
    cy.url().should('include', '/post/')
    cy.get('[data-cy=post-title]').should('exist')
  })
  
  it('搜索功能正常工作', () => {
    const searchTerm = 'Vue.js'
    cy.get('[data-cy=search-input]').type(searchTerm)
    cy.get('[data-cy=search-button]').click()
    cy.url().should('include', `/search?q=${searchTerm}`)
  })
})
```

### 9.3 性能测试

#### 组件性能监控
```javascript
// utils/performance.js
export const measureComponentRender = (componentName, renderFn) => {
  const start = performance.now()
  const result = renderFn()
  const end = performance.now()
  
  console.log(`${componentName} 渲染耗时: ${end - start}ms`)
  return result
}

// 使用示例
export default {
  name: 'ArticleList',
  mounted() {
    this.$nextTick(() => {
      measureComponentRender('ArticleList', () => {
        // 组件渲染逻辑
      })
    })
  }
}
```