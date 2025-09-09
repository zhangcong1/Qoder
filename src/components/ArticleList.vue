<template>
  <div class="article-list" :class="{ 'mobile': isMobile, 'loading': loading }">
    <!-- 文章列表 -->
    <div class="articles-container">
      <transition-group name="list" tag="div" class="articles-grid">
        <ArticleCard
          v-for="article in articles"
          :key="article.id"
          :article="article"
          :show-author="showAuthor"
          :compact="compact"
          @click="handleArticleClick"
          @like="handleLike"
          @collect="handleCollect"
        />
      </transition-group>
      
      <!-- 空状态 -->
      <div v-if="!loading && articles.length === 0" class="empty-state">
        <div class="empty-image">
          <i class="el-icon-document"></i>
        </div>
        <h3 class="empty-title">暂无文章</h3>
        <p class="empty-description">{{ emptyText }}</p>
        <el-button v-if="showRefresh" @click="handleRefresh" type="primary">
          刷新
        </el-button>
      </div>
    </div>
    
    <!-- 加载更多 -->
    <div v-if="false" class="load-more">
      <!-- 不再显示加载更多，因为我们使用静态数据 -->
    </div>
    
    <!-- 骨架屏 -->
    <div v-if="loading && articles.length === 0" class="skeleton-container">
      <div 
        v-for="i in skeletonCount" 
        :key="`skeleton-${i}`" 
        class="skeleton-article"
      >
        <div v-if="!compact" class="skeleton skeleton--image"></div>
        <div class="skeleton-content">
          <div class="skeleton skeleton--title"></div>
          <div v-if="!compact" class="skeleton skeleton--paragraph">
            <div class="skeleton skeleton--text"></div>
            <div class="skeleton skeleton--text"></div>
            <div class="skeleton skeleton--text"></div>
          </div>
          <div class="skeleton-meta">
            <div class="skeleton skeleton--avatar"></div>
            <div class="skeleton skeleton--text" style="width: 100px;"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import ArticleCard from '@/components/ArticleCard.vue'
// import InfiniteLoading from 'vue-infinite-loading' // 不再需要

export default {
  name: 'ArticleList',
  
  components: {
    ArticleCard
    // InfiniteLoading // 不再需要
  },
  
  props: {
    // 数据源类型
    source: {
      type: String,
      default: 'home', // home, category, tag, search, user
      validator: value => ['home', 'category', 'tag', 'search', 'user'].includes(value)
    },
    
    // 分类名称（当source为category时使用）
    category: {
      type: String,
      default: ''
    },
    
    // 标签名称（当source为tag时使用）
    tag: {
      type: String,
      default: ''
    },
    
    // 用户ID（当source为user时使用）
    userId: {
      type: [String, Number],
      default: null
    },
    
    // 搜索关键词（当source为search时使用）
    keyword: {
      type: String,
      default: ''
    },
    
    // 是否显示作者信息
    showAuthor: {
      type: Boolean,
      default: true
    },
    
    // 是否紧凑模式
    compact: {
      type: Boolean,
      default: false
    },
    
    // 每页数量
    pageSize: {
      type: Number,
      default: 20
    },
    
    // 空状态文本
    emptyText: {
      type: String,
      default: '暂时没有找到相关文章'
    },
    
    // 是否显示刷新按钮
    showRefresh: {
      type: Boolean,
      default: true
    },
    
    // 骨架屏数量
    skeletonCount: {
      type: Number,
      default: 6
    }
  },
  
  data() {
    return {
      articles: [],
      loading: false,
      hasMore: true,
      currentPage: 1,
      infiniteId: Date.now(),
      error: null
    }
  },
  
  computed: {
    ...mapGetters({
      isMobile: 'ui/isMobile'
    })
  },
  
  watch: {
    // 监听参数变化，重新加载数据 - 但现在不需要了
    category() {
      // 不做任何操作
    },
    
    tag() {
      // 不做任何操作
    },
    
    userId() {
      // 不做任何操作
    },
    
    keyword() {
      // 不做任何操作
    }
  },
  
  created() {
    this.initMockArticles()
  },
  
  methods: {
    ...mapActions({
      likeArticle: 'article/likeArticle',
      collectArticle: 'article/collectArticle'
    }),
    
    // 初始化模拟文章数据
    initMockArticles() {
      // 直接设置模拟文章数据，不发起任何请求
      const mockArticles = [
        {
          id: 1,
          title: 'Vue 3 + TypeScript 最佳实践指南',
          summary: '深入探讨Vue 3与TypeScript结合使用的最佳实践，包括组件类型定义、Composition API的类型安全等方面的详细讲解。',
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
      
      // 直接设置数据到组件
      this.articles = mockArticles
      this.loading = false
      this.hasMore = false
    },
    
    // 无限滚动加载 - 不再需要，因为我们使用静态数据
    async handleInfiniteLoad($state) {
      // 直接完成，不再加载更多数据
      $state.complete()
    },
    
    // 重试加载 - 不再需要
    handleRetry() {
      // 不做任何操作
    },
    
    // 刷新数据 - 不再需要
    async handleRefresh() {
      // 不做任何操作
    },
    
    // 重置并加载数据 - 不再需要
    async resetAndLoad() {
      // 不做任何操作
    },
    
    // 文章点击处理
    handleArticleClick(article) {
      // 添加到阅读历史
      this.$store.commit('user/ADD_TO_HISTORY', {
        id: article.id,
        title: article.title,
        cover: article.cover,
        readTime: Date.now()
      })
      
      // 跳转到文章详情页
      this.$router.push(`/post/${article.id}`)
      
      this.$emit('article-click', article)
    },
    
    // 点赞处理
    async handleLike(articleId) {
      try {
        await this.likeArticle(articleId)
        this.$emit('article-like', articleId)
      } catch (error) {
        this.$error('点赞失败')
      }
    },
    
    // 收藏处理
    async handleCollect(articleId) {
      try {
        await this.collectArticle(articleId)
        this.$emit('article-collect', articleId)
      } catch (error) {
        this.$error('收藏失败')
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.article-list {
  width: 100%;
  
  &.mobile {
    .articles-grid {
      grid-template-columns: 1fr;
      gap: var(--spacing-md);
    }
  }
}

.articles-container {
  margin-bottom: var(--spacing-xl);
}

.articles-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: var(--spacing-lg);
  
  @media (max-width: 1200px) {
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: var(--spacing-md);
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: var(--spacing-md);
  }
}

// 空状态样式
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-3xl) var(--spacing-lg);
  text-align: center;
  
  .empty-image {
    width: 80px;
    height: 80px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--bg-tertiary);
    border-radius: 50%;
    margin-bottom: var(--spacing-lg);
    
    i {
      font-size: 32px;
      color: var(--text-tertiary);
    }
  }
  
  .empty-title {
    font-size: var(--font-size-xl);
    font-weight: var(--font-weight-medium);
    color: var(--text-secondary);
    margin-bottom: var(--spacing-sm);
  }
  
  .empty-description {
    color: var(--text-tertiary);
    margin-bottom: var(--spacing-lg);
    max-width: 400px;
    line-height: 1.6;
  }
}

// 加载更多样式
.load-more {
  padding: var(--spacing-lg) 0;
  
  .no-more-tip,
  .no-results-tip,
  .error-tip {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--spacing-sm);
    color: var(--text-tertiary);
    font-size: var(--font-size-sm);
    padding: var(--spacing-md);
  }
  
  .error-tip {
    color: var(--error-color);
  }
}

// 骨架屏样式
.skeleton-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: var(--spacing-lg);
  
  @media (max-width: 1200px) {
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
}

.skeleton-article {
  background: var(--bg-primary);
  border: 1px solid var(--border-light);
  border-radius: var(--border-radius-lg);
  overflow: hidden;
  
  .skeleton--image {
    height: 180px;
    margin-bottom: 0;
  }
  
  .skeleton-content {
    padding: var(--spacing-lg);
    
    .skeleton--title {
      height: 24px;
      width: 80%;
      margin-bottom: var(--spacing-md);
    }
    
    .skeleton--paragraph {
      margin-bottom: var(--spacing-md);
    }
    
    .skeleton-meta {
      display: flex;
      align-items: center;
      gap: var(--spacing-sm);
      
      .skeleton--avatar {
        width: 24px;
        height: 24px;
        border-radius: 50%;
        flex-shrink: 0;
      }
    }
  }
}

// 列表过渡动画
.list-enter-active,
.list-leave-active {
  transition: all var(--transition-base);
}

.list-enter {
  opacity: 0;
  transform: translateY(20px);
}

.list-leave-to {
  opacity: 0;
  transform: scale(0.9);
}

.list-move {
  transition: transform var(--transition-base);
}

// 加载状态
.article-list.loading {
  .articles-grid {
    opacity: 0.6;
    pointer-events: none;
  }
}
</style>