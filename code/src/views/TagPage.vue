<template>
  <div class="tag-page">
    <!-- 标签头部 -->
    <div class="tag-header">
      <div class="tag-info">
        <div class="tag-icon">🏷️</div>
        <div class="tag-details">
          <h1 class="tag-name">#{{ tagName }}</h1>
          <p class="tag-description">包含 "{{ tagName }}" 标签的所有文章</p>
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
import { mapState, mapGetters, mapActions } from 'vuex'
import ArticleList from '@/components/ArticleList.vue'

export default {
  name: 'TagPage',
  components: {
    ArticleList
  },
  props: {
    name: {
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
    ...mapGetters('article', ['hasMoreArticles']),

    tagName() {
      return decodeURIComponent(this.name)
    },

    emptyMessage() {
      return `暂无包含 "${this.tagName}" 标签的文章`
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
    ...mapActions('article', ['fetchArticlesByTag']),

    async loadArticles(params = {}) {
      try {
        await this.fetchArticlesByTag({
          tagName: this.tagName,
          params: {
            page: 1,
            limit: 10,
            sort: this.currentSort,
            ...params
          }
        })
      } catch (error) {
        console.error('加载标签文章失败:', error)
      }
    },

    async handleSortChange(sortValue) {
      this.currentSort = sortValue
      await this.loadArticles({ sort: sortValue })
    },

    async handleLoadMore() {
      if (this.loadingMore || !this.hasMore) return

      this.loadingMore = true
      try {
        await this.fetchArticlesByTag({
          tagName: this.tagName,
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
    }
  },
  async created() {
    await this.loadArticles()
    document.title = `标签 "${this.tagName}" - 技术博客`
  },
  async beforeRouteUpdate(to, from, next) {
    if (to.params.name !== from.params.name) {
      await this.loadArticles()
      document.title = `标签 "${decodeURIComponent(to.params.name)}" - 技术博客`
    }
    next()
  }
}
</script>

<style scoped>
.tag-page {
  width: 100%;
}

.tag-header {
  background: #fff;
  border-radius: 12px;
  padding: 32px;
  margin-bottom: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.tag-info {
  display: flex;
  align-items: center;
  gap: 24px;
}

.tag-icon {
  font-size: 48px;
  background: #fff5f5;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.tag-name {
  font-size: 32px;
  font-weight: 700;
  color: #2e3135;
  margin: 0 0 12px 0;
}

.tag-description {
  font-size: 16px;
  color: #8a919f;
  margin: 0;
  line-height: 1.6;
}

@media (max-width: 768px) {
  .tag-header {
    padding: 24px 20px;
  }

  .tag-info {
    flex-direction: column;
    text-align: center;
    gap: 16px;
  }

  .tag-icon {
    width: 64px;
    height: 64px;
    font-size: 32px;
  }

  .tag-name {
    font-size: 24px;
  }
}

.dark .tag-header {
  background: #2a2a2a;
}

.dark .tag-name {
  color: #e0e0e0;
}

.dark .tag-description {
  color: #b0b0b0;
}
</style>