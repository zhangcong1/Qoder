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
      :empty-message="`${category?.name || '该分类'}下暂无文章`"
      @sort-change="handleSortChange"
      @load-more="handleLoadMore"
    />
  </div>
</template>

<script>
import { mapState, mapGetters, mapActions } from 'vuex'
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
  data() {
    return {
      currentSort: 'latest',
      loadingMore: false
    }
  },
  computed: {
    ...mapState('article', ['articles', 'loading', 'pagination']),
    ...mapGetters('category', ['getCategoryBySlug']),
    ...mapGetters('article', ['hasMoreArticles']),

    category() {
      return this.getCategoryBySlug(this.slug)
    },

    hasMore() {
      return this.hasMoreArticles
    },

    currentPage() {
      return this.pagination.page
    },

    totalCount() {
      return this.pagination.total
    }
  },
  methods: {
    ...mapActions('article', ['fetchArticlesByCategory']),
    ...mapActions('category', ['fetchCategories', 'selectCategory']),

    async loadArticles(params = {}) {
      if (!this.category) return

      try {
        await this.fetchArticlesByCategory({
          categorySlug: this.slug,
          params: {
            page: 1,
            limit: 10,
            sort: this.currentSort,
            ...params
          }
        })
      } catch (error) {
        console.error('加载分类文章失败:', error)
      }
    },

    async handleSortChange(sortValue) {
      this.currentSort = sortValue
      await this.loadArticles({ sort: sortValue })
    },

    async handleLoadMore() {
      if (this.loadingMore || !this.hasMore || !this.category) return

      this.loadingMore = true
      try {
        await this.fetchArticlesByCategory({
          categorySlug: this.slug,
          params: {
            page: this.currentPage + 1,
            limit: 10,
            sort: this.currentSort
          }
        })
      } catch (error) {
        console.error('加载更多文章失败:', error)
      } finally {
        this.loadingMore = false
      }
    },

    async initializePage() {
      // 确保分类数据已加载
      if (!this.category) {
        await this.fetchCategories()
      }

      if (this.category) {
        this.selectCategory(this.category)
        await this.loadArticles()
        
        // 更新页面标题
        document.title = `${this.category.name} - 技术博客`
      }
    }
  },
  async created() {
    await this.initializePage()
  },
  async beforeRouteUpdate(to, from, next) {
    if (to.params.slug !== from.params.slug) {
      // 不直接修改props，而是重新初始化
      await this.initializePage(to.params.slug)
    }
    next()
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