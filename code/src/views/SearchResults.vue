<template>
  <div class="search-results">
    <!-- 搜索结果头部 -->
    <div class="search-header">
      <div class="search-info">
        <h1 class="search-title">
          <span class="search-icon">🔍</span>
          搜索结果
        </h1>
        <p class="search-description" v-if="keyword">
          搜索关键词：<strong>"{{ keyword }}"</strong>
          <span v-if="!loading && totalCount > 0">
            ，找到 {{ totalCount }} 篇相关文章
          </span>
        </p>
      </div>
    </div>

    <!-- 搜索建议 -->
    <div class="search-suggestions" v-if="!loading && keyword && totalCount === 0">
      <h3>搜索建议</h3>
      <ul class="suggestions-list">
        <li>检查关键词拼写是否正确</li>
        <li>尝试使用更通用的关键词</li>
        <li>尝试使用不同的关键词组合</li>
        <li>浏览 <router-link to="/">首页</router-link> 查看热门文章</li>
      </ul>
    </div>

    <!-- 文章列表 -->
    <ArticleList
      :articles="searchResults"
      :loading="loading"
      :loading-more="loadingMore"
      :has-more="hasMore"
      :current-sort="currentSort"
      :current-page="currentPage"
      :total-count="totalCount"
      :show-header="false"
      :empty-message="getEmptyMessage()"
      @sort-change="handleSortChange"
      @load-more="handleLoadMore"
    />
  </div>
</template>

<script>
import { mapState, mapGetters, mapActions } from 'vuex'
import ArticleList from '@/components/ArticleList.vue'

export default {
  name: 'SearchResults',
  components: {
    ArticleList
  },
  props: {
    keyword: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      currentSort: 'latest',
      loadingMore: false
    }
  },
  computed: {
    ...mapState('search', ['searchResults', 'loading', 'pagination']),
    ...mapGetters('search', ['hasMoreResults']),

    hasMore() {
      return this.hasMoreResults
    },

    currentPage() {
      return this.pagination.page
    },

    totalCount() {
      return this.pagination.total
    }
  },
  methods: {
    ...mapActions('search', ['performSearch']),

    async searchArticles(params = {}) {
      if (!this.keyword?.trim()) return

      try {
        await this.performSearch({
          keyword: this.keyword,
          params: {
            page: 1,
            limit: 10,
            sort: this.currentSort,
            ...params
          }
        })
      } catch (error) {
        console.error('搜索失败:', error)
      }
    },

    async handleSortChange(sortValue) {
      this.currentSort = sortValue
      await this.searchArticles({ sort: sortValue })
    },

    async handleLoadMore() {
      if (this.loadingMore || !this.hasMore || !this.keyword?.trim()) return

      this.loadingMore = true
      try {
        await this.performSearch({
          keyword: this.keyword,
          params: {
            page: this.currentPage + 1,
            limit: 10,
            sort: this.currentSort
          }
        })
      } catch (error) {
        console.error('加载更多搜索结果失败:', error)
      } finally {
        this.loadingMore = false
      }
    },

    getEmptyMessage() {
      if (!this.keyword) {
        return '请输入搜索关键词'
      }
      return `没有找到包含 "${this.keyword}" 的文章`
    }
  },
  async created() {
    if (this.keyword) {
      await this.searchArticles()
      // 更新页面标题
      document.title = `搜索 "${this.keyword}" - 技术博客`
    }
  },
  async beforeRouteUpdate(to, from, next) {
    const newKeyword = to.query.q
    if (newKeyword !== this.keyword) {
      this.keyword = newKeyword
      if (newKeyword) {
        await this.searchArticles()
        document.title = `搜索 "${newKeyword}" - 技术博客`
      }
    }
    next()
  }
}
</script>

<style scoped>
.search-results {
  width: 100%;
}

.search-header {
  background: #fff;
  border-radius: 12px;
  padding: 32px;
  margin-bottom: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.search-title {
  font-size: 28px;
  font-weight: 700;
  color: #2e3135;
  margin: 0 0 12px 0;
  display: flex;
  align-items: center;
}

.search-icon {
  margin-right: 12px;
  font-size: 32px;
}

.search-description {
  font-size: 16px;
  color: #8a919f;
  margin: 0;
  line-height: 1.6;
}

.search-description strong {
  color: #1e80ff;
  font-weight: 600;
}

/* 搜索建议 */
.search-suggestions {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.search-suggestions h3 {
  font-size: 18px;
  font-weight: 600;
  color: #2e3135;
  margin: 0 0 16px 0;
}

.suggestions-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.suggestions-list li {
  padding: 8px 0;
  color: #8a919f;
  font-size: 14px;
  position: relative;
  padding-left: 20px;
}

.suggestions-list li::before {
  content: '•';
  position: absolute;
  left: 0;
  color: #1e80ff;
  font-weight: bold;
}

.suggestions-list a {
  color: #1e80ff;
  text-decoration: none;
  font-weight: 500;
}

.suggestions-list a:hover {
  text-decoration: underline;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .search-header {
    padding: 24px 20px;
  }

  .search-title {
    font-size: 24px;
  }

  .search-icon {
    font-size: 28px;
    margin-right: 8px;
  }

  .search-description {
    font-size: 14px;
  }

  .search-suggestions {
    padding: 20px;
  }

  .search-suggestions h3 {
    font-size: 16px;
  }
}

@media (max-width: 480px) {
  .search-header {
    padding: 20px 16px;
  }

  .search-title {
    font-size: 20px;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }

  .search-icon {
    margin-right: 0;
  }

  .search-suggestions {
    padding: 16px;
  }
}

/* 深色模式 */
.dark .search-header {
  background: #2a2a2a;
}

.dark .search-title {
  color: #e0e0e0;
}

.dark .search-description {
  color: #b0b0b0;
}

.dark .search-suggestions {
  background: #2a2a2a;
}

.dark .search-suggestions h3 {
  color: #e0e0e0;
}

.dark .suggestions-list li {
  color: #b0b0b0;
}
</style>