<template>
  <div class="category-page">
    <!-- 分类头部 -->
    <div class="category-header" v-if="category">
      <div class="category-info">
        <div class="category-icon">{{ category.icon }}</div>
        <div class="category-details">
          <h1 class="category-name">{{ category.name }}</h1>
          <p class="category-description">{{ category.description }}</p>
          <div class="category-stats">
            <span class="stat-item">
              📄 {{ category.articleCount }} 篇文章
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- 文章列表 -->
    <ArticleList
      :articles="articles"
      :loading="loading"
      :loading-more="loadingMore"
      :has-more="hasMore"
      :current-sort="currentSort"
      :current-page="currentPage"
      :total-count="totalCount"
      :show-header="false"
      :empty-message="emptyMessage"
      @sort-change="handleSortChange"
      @load-more="handleLoadMore"
    />
  </div>
</template>

<script>
import { ref, computed, watch, onMounted } from 'vue'
import { useStore } from 'vuex'
import ArticleList from '@/components/ArticleList.vue'

export default {
  name: 'CategoryPage',
  components: {
    ArticleList
  },
  props: {
    slug: {
      type: String,
      required: true
    }
  },
  setup(props) {
    const store = useStore()
    
    // 使用Composition API管理处理状态
    const currentSort = ref('latest')
    const loadingMore = ref(false)
    
    // 计算属性
    const articles = computed(() => store.state.article.articles)
    const loading = computed(() => store.state.article.loading)
    const pagination = computed(() => store.state.article.pagination)
    const hasMore = computed(() => store.getters['article/hasMoreArticles'])
    
    const category = computed(() => store.getters['category/getCategoryBySlug'](props.slug))
    const currentPage = computed(() => pagination.value.page)
    const totalCount = computed(() => pagination.value.total)
    
    const emptyMessage = computed(() => {
      return `${category.value?.name || '该分类'}下暂无文章`
    })
    
    // 方法
    const loadArticles = async (params = {}) => {
      if (!category.value) return
      
      try {
        await store.dispatch('article/fetchArticlesByCategory', {
          categorySlug: props.slug,
          params: {
            page: 1,
            limit: 10,
            sort: currentSort.value,
            ...params
          }
        })
      } catch (error) {
        console.error('加载分类文章失败:', error)
      }
    }
    
    const handleSortChange = async (sortValue) => {
      currentSort.value = sortValue
      await loadArticles({ sort: sortValue })
    }
    
    const handleLoadMore = async () => {
      if (loadingMore.value || !hasMore.value || !category.value) return
      
      loadingMore.value = true
      try {
        await store.dispatch('article/fetchArticlesByCategory', {
          categorySlug: props.slug,
          params: {
            page: currentPage.value + 1,
            limit: 10,
            sort: currentSort.value
          }
        })
      } catch (error) {
        console.error('加载更多文章失败:', error)
      } finally {
        loadingMore.value = false
      }
    }
    
    const initializePage = async () => {
      // 确保分类数据已加载
      if (!category.value) {
        await store.dispatch('category/fetchCategories')
      }
      
      if (category.value) {
        store.dispatch('category/selectCategory', category.value)
        await loadArticles()
        
        // 更新页面标题
        document.title = `${category.value.name} - 技术博客`
      }
    }
    
    // 监听 slug 变化
    watch(() => props.slug, async () => {
      await initializePage()
    })
    
    // 生命周期
    onMounted(async () => {
      await initializePage()
    })
    
    return {
      currentSort,
      loadingMore,
      articles,
      loading,
      hasMore,
      category,
      currentPage,
      totalCount,
      emptyMessage,
      handleSortChange,
      handleLoadMore
    }
  }
}
</script>

<style scoped>
.category-page {
  width: 100%;
}

.category-header {
  background: #fff;
  border-radius: 12px;
  padding: 32px;
  margin-bottom: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.category-info {
  display: flex;
  align-items: flex-start;
  gap: 24px;
}

.category-icon {
  font-size: 48px;
  background: #f0f9ff;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.category-details {
  flex: 1;
}

.category-name {
  font-size: 32px;
  font-weight: 700;
  color: #2e3135;
  margin: 0 0 12px 0;
}

.category-description {
  font-size: 16px;
  color: #8a919f;
  margin: 0 0 16px 0;
  line-height: 1.6;
}

.category-stats {
  display: flex;
  gap: 24px;
}

.stat-item {
  display: flex;
  align-items: center;
  font-size: 14px;
  color: #8a919f;
  font-weight: 500;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .category-header {
    padding: 24px 20px;
  }

  .category-info {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 16px;
  }

  .category-icon {
    width: 64px;
    height: 64px;
    font-size: 32px;
  }

  .category-name {
    font-size: 24px;
  }

  .category-description {
    font-size: 14px;
  }

  .category-stats {
    justify-content: center;
  }
}

@media (max-width: 480px) {
  .category-header {
    padding: 20px 16px;
  }

  .category-name {
    font-size: 20px;
  }

  .category-stats {
    flex-direction: column;
    gap: 8px;
  }
}

/* 深色模式 */
.dark .category-header {
  background: #2a2a2a;
}

.dark .category-name {
  color: #e0e0e0;
}

.dark .category-description {
  color: #b0b0b0;
}

.dark .category-icon {
  background: rgba(30, 128, 255, 0.1);
}
</style>