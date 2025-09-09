// import api from '@/services/api' // 禁用网络请求

// 模拟文章数据
const mockArticles = [
  {
    id: 1,
    title: 'Vue 3 + TypeScript 最佳实践指南',
    summary: '深入探讨Vue 3与TypeScript结合使用的最佳实践，包括组件类型定义、Composition API的类型安全等方面的详细讲解。',
    content: `# Vue 3 + TypeScript 最佳实践指南

## 前言
在现代前端开发中，Vue 3与TypeScript的结合已经成为主流选择。本文将深入探讨如何在Vue 3项目中优雅地使用TypeScript。

## 1. 项目初始化

\`\`\`bash
npm create vue@latest my-vue-app
cd my-vue-app
npm install
\`\`\`

## 2. 组件类型定义

\`\`\`typescript
<script setup lang="ts">
import { ref, computed } from 'vue'

interface User {
  id: number
  name: string
  email: string
}

const user = ref<User>({
  id: 1,
  name: 'John Doe',
  email: 'john@example.com'
})
</script>
\`\`\`

这样的类型定义能够提供完整的类型检查和IDE支持。`,
    cover: '/images/vue-typescript.jpg',
    author: {
      id: 1,
      username: 'vue_master',
      nickname: 'Vue技术专家',
      avatar: '/images/avatar1.jpg'
    },
    category: 'frontend',
    tags: ['Vue3', 'TypeScript', '前端开发'],
    likeCount: 258,
    commentCount: 43,
    collectCount: 156,
    viewCount: 2341,
    publishTime: '2024-01-15T10:30:00Z',
    liked: false,
    collected: false
  },
  {
    id: 2,
    title: 'Node.js 性能优化实战经验分享',
    summary: '从实际项目出发，分享Node.js应用性能优化的经验和技巧，包括内存管理、异步处理、数据库优化等方面。',
    content: `# Node.js 性能优化实战经验分享

## 概述
Node.js作为后端开发的重要选择，性能优化是每个开发者都需要掌握的技能。

## 1. 内存管理

### 避免内存泄漏
\`\`\`javascript
// 错误示例
const cache = {}
app.get('/api/data/:id', (req, res) => {
  cache[req.params.id] = data // 可能导致内存泄漏
})

// 正确示例
const LRU = require('lru-cache')
const cache = new LRU({ max: 500 })
\`\`\`

## 2. 异步处理优化

使用Promise和async/await来处理异步操作，避免回调地狱。`,
    cover: '/images/nodejs-performance.jpg',
    author: {
      id: 2,
      username: 'node_expert',
      nickname: 'Node.js架构师',
      avatar: '/images/avatar2.jpg'
    },
    category: 'backend',
    tags: ['Node.js', '性能优化', '后端开发'],
    likeCount: 189,
    commentCount: 67,
    collectCount: 234,
    viewCount: 1856,
    publishTime: '2024-01-12T14:20:00Z',
    liked: false,
    collected: false
  },
  {
    id: 3,
    title: 'React Native 跨平台开发指南',
    summary: 'React Native作为跨平台移动开发的首选方案，本文将介绍从入门到实战的完整开发流程。',
    content: `# React Native 跨平台开发指南

## 为什么选择React Native

React Native允许开发者使用JavaScript和React构建原生移动应用。

## 环境搭建

\`\`\`bash
npx react-native init MyApp
cd MyApp
npx react-native run-android
\`\`\`

## 核心概念

### 组件
\`\`\`jsx
import React from 'react'
import { View, Text, StyleSheet } from 'react-native'

const App = () => {
  return (
    <View style={styles.container}>
      <Text>Hello React Native!</Text>
    </View>
  )
}
\`\`\``,
    cover: '/images/react-native.jpg',
    author: {
      id: 3,
      username: 'mobile_dev',
      nickname: '移动开发工程师',
      avatar: '/images/avatar3.jpg'
    },
    category: 'mobile',
    tags: ['React Native', '移动开发', '跨平台'],
    likeCount: 167,
    commentCount: 29,
    collectCount: 98,
    viewCount: 1432,
    publishTime: '2024-01-10T09:15:00Z',
    liked: true,
    collected: false
  },
  {
    id: 4,
    title: '深入理解JavaScript闭包与作用域',
    summary: 'JavaScript中的闭包是一个重要但容易混淆的概念，本文通过实例详细解释闭包的原理和应用场景。',
    content: `# 深入理解JavaScript闭包与作用域

## 什么是闭包

闭包是指有权访问另一个函数作用域中变量的函数。

\`\`\`javascript
function outer() {
  let count = 0
  
  return function inner() {
    count++
    console.log(count)
  }
}

const counter = outer()
counter() // 1
counter() // 2
\`\`\`

## 闭包的应用场景

1. 数据私有化
2. 模块化编程
3. 回调函数
4. 函数柯里化`,
    cover: '/images/javascript-closure.jpg',
    author: {
      id: 4,
      username: 'js_guru',
      nickname: 'JavaScript大师',
      avatar: '/images/avatar4.jpg'
    },
    category: 'frontend',
    tags: ['JavaScript', '闭包', '作用域'],
    likeCount: 445,
    commentCount: 78,
    collectCount: 287,
    viewCount: 3254,
    publishTime: '2024-01-08T16:45:00Z',
    liked: false,
    collected: true
  },
  {
    id: 5,
    title: 'Docker容器化部署最佳实践',
    summary: '从零开始学习Docker容器技术，包括镜像构建、容器编排、生产环境部署等实用技巧。',
    content: `# Docker容器化部署最佳实践

## Docker基础

Docker是一个开源的容器化平台，可以帮助开发者更好地打包、分发和运行应用。

## Dockerfile编写

\`\`\`dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
\`\`\`

## Docker Compose

\`\`\`yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
  db:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: password
\`\`\``,
    cover: '/images/docker.jpg',
    author: {
      id: 5,
      username: 'devops_pro',
      nickname: 'DevOps工程师',
      avatar: '/images/avatar5.jpg'
    },
    category: 'devtools',
    tags: ['Docker', '容器化', 'DevOps'],
    likeCount: 312,
    commentCount: 54,
    collectCount: 198,
    viewCount: 2187,
    publishTime: '2024-01-05T11:30:00Z',
    liked: false,
    collected: false
  }
]

// 模拟热门标签
const mockHotTags = [
  { id: 1, name: 'Vue3', count: 234, color: '#4fc08d' },
  { id: 2, name: 'JavaScript', count: 567, color: '#f7df1e' },
  { id: 3, name: 'TypeScript', count: 189, color: '#3178c6' },
  { id: 4, name: 'React', count: 445, color: '#61dafb' },
  { id: 5, name: 'Node.js', count: 298, color: '#68a063' },
  { id: 6, name: 'Python', count: 356, color: '#3776ab' },
  { id: 7, name: 'Docker', count: 167, color: '#2496ed' },
  { id: 8, name: '前端开发', count: 423, color: '#ff6b6b' }
]

// 模拟推荐作者
const mockRecommendAuthors = [
  {
    id: 1,
    username: 'vue_master',
    nickname: 'Vue技术专家',
    avatar: '/images/avatar1.jpg',
    bio: '专注Vue.js生态，分享前端开发经验',
    followersCount: 1234,
    articlesCount: 89,
    isFollowing: false
  },
  {
    id: 2,
    username: 'node_expert',
    nickname: 'Node.js架构师',
    avatar: '/images/avatar2.jpg',
    bio: 'Node.js后端架构设计专家',
    followersCount: 987,
    articlesCount: 156,
    isFollowing: true
  },
  {
    id: 3,
    username: 'mobile_dev',
    nickname: '移动开发工程师',
    avatar: '/images/avatar3.jpg',
    bio: 'React Native & Flutter 开发者',
    followersCount: 654,
    articlesCount: 78,
    isFollowing: false
  }
]

const articleModule = {
  namespaced: true,
  
  state: {
    // 首页文章列表
    homeArticles: [],
    homeCurrentPage: 1,
    homeHasMore: true,
    homeLoading: false,
    
    // 分类文章
    categoryArticles: {},
    
    // 当前文章详情
    currentArticle: null,
    articleLoading: false,
    
    // 热门标签
    hotTags: [],
    
    // 推荐作者
    recommendAuthors: [],
    
    // 文章搜索结果
    searchResults: [],
    searchLoading: false,
    searchHasMore: true,
    searchCurrentPage: 1,
    
    // 用户文章
    userArticles: [],
    
    // 文章统计
    totalCount: 0
  },
  
  mutations: {
    SET_HOME_ARTICLES(state, articles) {
      state.homeArticles = articles
    },
    
    APPEND_HOME_ARTICLES(state, articles) {
      state.homeArticles.push(...articles)
    },
    
    SET_HOME_LOADING(state, loading) {
      state.homeLoading = loading
    },
    
    SET_HOME_HAS_MORE(state, hasMore) {
      state.homeHasMore = hasMore
    },
    
    SET_HOME_CURRENT_PAGE(state, page) {
      state.homeCurrentPage = page
    },
    
    SET_CATEGORY_ARTICLES(state, { category, articles }) {
      state.categoryArticles = {
        ...state.categoryArticles,
        [category]: articles
      }
    },
    
    SET_CURRENT_ARTICLE(state, article) {
      state.currentArticle = article
    },
    
    SET_ARTICLE_LOADING(state, loading) {
      state.articleLoading = loading
    },
    
    SET_HOT_TAGS(state, tags) {
      state.hotTags = tags
    },
    
    SET_RECOMMEND_AUTHORS(state, authors) {
      state.recommendAuthors = authors
    },
    
    SET_SEARCH_RESULTS(state, results) {
      state.searchResults = results
    },
    
    APPEND_SEARCH_RESULTS(state, results) {
      state.searchResults.push(...results)
    },
    
    SET_SEARCH_LOADING(state, loading) {
      state.searchLoading = loading
    },
    
    SET_SEARCH_HAS_MORE(state, hasMore) {
      state.searchHasMore = hasMore
    },
    
    SET_SEARCH_CURRENT_PAGE(state, page) {
      state.searchCurrentPage = page
    },
    
    SET_USER_ARTICLES(state, articles) {
      state.userArticles = articles
    },
    
    UPDATE_ARTICLE_LIKE(state, { articleId, liked, likeCount }) {
      // 更新首页文章列表中的点赞状态
      const homeArticle = state.homeArticles.find(article => article.id === articleId)
      if (homeArticle) {
        homeArticle.liked = liked
        homeArticle.likeCount = likeCount
      }
      
      // 更新当前文章详情的点赞状态
      if (state.currentArticle && state.currentArticle.id === articleId) {
        state.currentArticle.liked = liked
        state.currentArticle.likeCount = likeCount
      }
      
      // 更新搜索结果中的点赞状态
      const searchArticle = state.searchResults.find(article => article.id === articleId)
      if (searchArticle) {
        searchArticle.liked = liked
        searchArticle.likeCount = likeCount
      }
    },
    
    UPDATE_ARTICLE_COLLECT(state, { articleId, collected, collectCount }) {
      // 更新首页文章列表中的收藏状态
      const homeArticle = state.homeArticles.find(article => article.id === articleId)
      if (homeArticle) {
        homeArticle.collected = collected
        homeArticle.collectCount = collectCount
      }
      
      // 更新当前文章详情的收藏状态
      if (state.currentArticle && state.currentArticle.id === articleId) {
        state.currentArticle.collected = collected
        state.currentArticle.collectCount = collectCount
      }
    },
    
    SET_TOTAL_COUNT(state, count) {
      state.totalCount = count
    }
  },
  
  actions: {
    async fetchHomeArticles({ commit, state }, { page = 1, size = 20, reset = false }) {
      if (state.homeLoading) return
      
      commit('SET_HOME_LOADING', true)
      
      try {
        // 模拟分页数据但不模拟网络延迟
        const startIndex = (page - 1) * size
        const endIndex = startIndex + size
        const articles = mockArticles.slice(startIndex, endIndex)
        const hasMore = endIndex < mockArticles.length
        const total = mockArticles.length
        
        if (reset || page === 1) {
          commit('SET_HOME_ARTICLES', articles)
        } else {
          commit('APPEND_HOME_ARTICLES', articles)
        }
        
        commit('SET_HOME_HAS_MORE', hasMore)
        commit('SET_HOME_CURRENT_PAGE', page)
        commit('SET_TOTAL_COUNT', total)
        
        return articles
      } catch (error) {
        console.error('获取文章列表失败:', error)
        throw error
      } finally {
        commit('SET_HOME_LOADING', false)
      }
    },
    
    async fetchCategoryArticles({ commit }, { category, page = 1, size = 20 }) {
      try {
        // 根据分类筛选模拟数据，不模拟网络延迟
        const categoryArticles = mockArticles.filter(article => article.category === category)
        
        commit('SET_CATEGORY_ARTICLES', { category, articles: categoryArticles })
        return categoryArticles
      } catch (error) {
        console.error('获取分类文章失败:', error)
        throw error
      }
    },
    
    async fetchArticleDetail({ commit }, articleId) {
      commit('SET_ARTICLE_LOADING', true)
      
      try {
        // 从模拟数据中查找文章，不模拟网络延迟
        const article = mockArticles.find(a => a.id == articleId)
        
        if (!article) {
          throw new Error('文章不存在')
        }
        
        // 模拟增加浏览量
        article.viewCount += 1
        
        commit('SET_CURRENT_ARTICLE', article)
        return article
      } catch (error) {
        console.error('获取文章详情失败:', error)
        throw error
      } finally {
        commit('SET_ARTICLE_LOADING', false)
      }
    },
    
    async fetchHotTags({ commit }) {
      try {
        // 直接返回模拟数据，不模拟网络延迟
        commit('SET_HOT_TAGS', mockHotTags)
        return mockHotTags
      } catch (error) {
        console.error('获取热门标签失败:', error)
        throw error
      }
    },
    
    async fetchRecommendAuthors({ commit }) {
      try {
        // 直接返回模拟数据，不模拟网络延迟
        commit('SET_RECOMMEND_AUTHORS', mockRecommendAuthors)
        return mockRecommendAuthors
      } catch (error) {
        console.error('获取推荐作者失败:', error)
        throw error
      }
    },
    
    async searchArticles({ commit, state }, { keyword, page = 1, size = 20, reset = false }) {
      if (state.searchLoading) return
      
      commit('SET_SEARCH_LOADING', true)
      
      try {
        // 使用本地模拟数据进行搜索，不发起网络请求
        const filteredArticles = keyword 
          ? mockArticles.filter(article => 
              article.title.includes(keyword) || 
              article.summary.includes(keyword) ||
              article.tags.some(tag => tag.includes(keyword))
            )
          : mockArticles
        
        const startIndex = (page - 1) * size
        const endIndex = startIndex + size
        const articles = filteredArticles.slice(startIndex, endIndex)
        const hasMore = endIndex < filteredArticles.length
        
        if (reset || page === 1) {
          commit('SET_SEARCH_RESULTS', articles)
        } else {
          commit('APPEND_SEARCH_RESULTS', articles)
        }
        
        commit('SET_SEARCH_HAS_MORE', hasMore)
        commit('SET_SEARCH_CURRENT_PAGE', page)
        
        return articles
      } catch (error) {
        console.error('搜索文章失败:', error)
        throw error
      } finally {
        commit('SET_SEARCH_LOADING', false)
      }
    },
    
    async likeArticle({ commit }, articleId) {
      try {
        // 直接处理，不模拟网络延迟
        const article = mockArticles.find(a => a.id === articleId)
        if (article) {
          const liked = !article.liked
          const likeCount = liked ? article.likeCount + 1 : article.likeCount - 1
          
          // 更新模拟数据
          article.liked = liked
          article.likeCount = likeCount
          
          commit('UPDATE_ARTICLE_LIKE', { articleId, liked, likeCount })
          return { liked, likeCount }
        }
        
        throw new Error('文章不存在')
      } catch (error) {
        console.error('点赞失败:', error)
        throw error
      }
    },
    
    async collectArticle({ commit }, articleId) {
      try {
        // 直接处理，不模拟网络延迟
        const article = mockArticles.find(a => a.id === articleId)
        if (article) {
          const collected = !article.collected
          const collectCount = collected ? article.collectCount + 1 : article.collectCount - 1
          
          // 更新模拟数据
          article.collected = collected
          article.collectCount = collectCount
          
          commit('UPDATE_ARTICLE_COLLECT', { articleId, collected, collectCount })
          return { collected, collectCount }
        }
        
        throw new Error('文章不存在')
      } catch (error) {
        console.error('收藏失败:', error)
        throw error
      }
    }
  },
  
  getters: {
    homeArticles: state => state.homeArticles,
    homeLoading: state => state.homeLoading,
    homeHasMore: state => state.homeHasMore,
    currentArticle: state => state.currentArticle,
    articleLoading: state => state.articleLoading,
    hotTags: state => state.hotTags,
    recommendAuthors: state => state.recommendAuthors,
    searchResults: state => state.searchResults,
    searchLoading: state => state.searchLoading,
    searchHasMore: state => state.searchHasMore,
    getCategoryArticles: state => category => state.categoryArticles[category] || []
  }
}

export default articleModule