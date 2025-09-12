<template>
  <div class="home">
    <!-- 欢迎横幅 -->
    <section class="hero-section">
      <div class="hero-content">
        <h1 class="hero-title">欢迎来到技术博客</h1>
        <p class="hero-description">
          分享前沿技术，交流开发经验，与千万开发者一起成长
        </p>
        <div class="hero-stats">
          <div class="stat-item">
            <span class="stat-number">{{ totalArticles }}</span>
            <span class="stat-label">技术文章</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">{{ totalCategories }}</span>
            <span class="stat-label">技术分类</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">10w+</span>
            <span class="stat-label">开发者</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 文章列表 -->
    <section class="articles-section">
      <ArticleList
        :articles="articles"
        :loading="loading"
        :loading-more="loadingMore"
        :has-more="hasMore"
        :current-sort="currentSort"
        :current-page="currentPage"
        :total-count="totalCount"
        :title="'最新文章'"
        :description="'分享最新的技术文章和开发经验'"
        @sort-change="handleSortChange"
        @load-more="handleLoadMore"
      />
    </section>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useStore } from 'vuex'
import ArticleList from '@/components/ArticleList.vue'

export default {
  name: 'HomePage',
  components: {
    ArticleList
  },
  setup() {
    const store = useStore()
    
    // 响应式数据
    const currentSort = ref('latest')
    const loadingMore = ref(false)
    
    // 计算属性
    const articles = computed(() => store.state.article.articles)
    const loading = computed(() => store.state.article.loading)
    const pagination = computed(() => store.state.article.pagination)
    const categories = computed(() => store.state.category.categories)
    const hasMore = computed(() => store.getters['article/hasMoreArticles'])
    
    const currentPage = computed(() => pagination.value.page)
    const totalCount = computed(() => pagination.value.total)
    
    const totalArticles = computed(() => {
      return categories.value.reduce((total, category) => total + category.articleCount, 0)
    })
    
    const totalCategories = computed(() => categories.value.length)
    
    // 方法
    const loadArticles = async (params = {}) => {
      try {
        await store.dispatch('article/fetchArticles', {
          page: 1,
          limit: 10,
          sort: currentSort.value,
          ...params
        })
      } catch (error) {
        console.error('加载文章失败:', error)
      }
    }
    
    const handleSortChange = async (sortValue) => {
      currentSort.value = sortValue
      await loadArticles({ sort: sortValue })
    }
    
    const handleLoadMore = async () => {
      if (loadingMore.value || !hasMore.value) return
      
      loadingMore.value = true
      try {
        await store.dispatch('article/fetchArticles', {
          page: currentPage.value + 1,
          limit: 10,
          sort: currentSort.value
        })
      } catch (error) {
        console.error('加载更多文章失败:', error)
      } finally {
        loadingMore.value = false
      }
    }
    
    // 生命周期
    onMounted(async () => {
      // 并行加载数据
      await Promise.all([
        loadArticles(),
        store.dispatch('category/fetchCategories')
      ])
    })
    
    return {
      currentSort,
      loadingMore,
      articles,
      loading,
      hasMore,
      currentPage,
      totalCount,
      totalArticles,
      totalCategories,
      handleSortChange,
      handleLoadMore
    }
  }
}
</script>

<style scoped>
.home {
  width: 100%;
}

/* 欢迎横幅 */
.hero-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  margin-bottom: 32px;
  overflow: hidden;
  position: relative;
}

.hero-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="50" cy="50" r="2" fill="rgba(255,255,255,0.1)"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>');
  opacity: 0.3;
}

.hero-content {
  position: relative;
  padding: 48px 32px;
  text-align: center;
  color: white;
  z-index: 1;
}

.hero-title {
  font-size: 36px;
  font-weight: 700;
  margin-bottom: 16px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.hero-description {
  font-size: 18px;
  margin-bottom: 32px;
  opacity: 0.9;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
}

.hero-stats {
  display: flex;
  justify-content: center;
  gap: 48px;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-number {
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 4px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.stat-label {
  font-size: 14px;
  opacity: 0.8;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

/* 文章区域 */
.articles-section {
  width: 100%;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .hero-content {
    padding: 32px 20px;
  }

  .hero-title {
    font-size: 28px;
  }

  .hero-description {
    font-size: 16px;
  }

  .hero-stats {
    gap: 24px;
  }

  .stat-number {
    font-size: 24px;
  }

  .stat-label {
    font-size: 12px;
  }
}

@media (max-width: 480px) {
  .hero-content {
    padding: 24px 16px;
  }

  .hero-title {
    font-size: 24px;
  }

  .hero-description {
    font-size: 14px;
  }

  .hero-stats {
    flex-direction: column;
    gap: 16px;
  }

  .stat-item {
    flex-direction: row;
    gap: 8px;
  }

  .stat-number {
    font-size: 20px;
  }
}

/* 深色模式 */
.dark .hero-section {
  background: linear-gradient(135deg, #2d3748 0%, #4a5568 100%);
}
</style>