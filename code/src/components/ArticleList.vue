<template>
  <div class="article-list">
    <!-- 文章列表头部 -->
    <div class="list-header" v-if="showHeader">
      <div class="header-left">
        <h2 class="list-title">{{ title }}</h2>
        <p v-if="description" class="list-description">{{ description }}</p>
      </div>
      
      <!-- 排序选项 -->
      <div class="sort-options">
        <button
          v-for="option in sortOptions"
          :key="option.value"
          class="sort-btn"
          :class="{ 'active': currentSort === option.value }"
          @click="handleSortChange(option.value)"
        >
          {{ option.label }}
        </button>
      </div>
    </div>

    <!-- 加载状态 -->
    <div v-if="loading && articles.length === 0" class="loading-container">
      <div class="loading-spinner"></div>
      <p class="loading-text">正在加载文章...</p>
    </div>

    <!-- 空状态 -->
    <div v-else-if="!loading && articles.length === 0" class="empty-state">
      <div class="empty-icon">📝</div>
      <h3 class="empty-title">暂无文章</h3>
      <p class="empty-description">{{ emptyMessage || '这里还没有文章，请稍后再来看看。' }}</p>
      <router-link v-if="showBackHome" to="/" class="back-home-btn">
        返回首页
      </router-link>
    </div>

    <!-- 文章列表 -->
    <div v-else class="articles-container">
      <div class="articles-grid">
        <ArticleCard
          v-for="article in articles"
          :key="article.id"
          :article="article"
          class="article-item"
        />
      </div>

      <!-- 加载更多 -->
      <div class="load-more-container" v-if="hasMore">
        <button
          v-if="!loadingMore"
          class="load-more-btn"
          @click="handleLoadMore"
        >
          加载更多文章
        </button>
        <div v-else class="loading-more">
          <div class="loading-spinner small"></div>
          <span>加载中...</span>
        </div>
      </div>

      <!-- 到底了提示 -->
      <div v-if="!hasMore && articles.length > 0" class="end-message">
        <span class="end-icon">🎉</span>
        <span class="end-text">已经到底了，没有更多文章了</span>
      </div>
    </div>

    <!-- 文章总数统计 -->
    <div v-if="showStats && articles.length > 0" class="list-stats">
      <span class="stats-text">
        共找到 <strong>{{ totalCount }}</strong> 篇文章
        <span v-if="currentPage > 1">
          ，当前第 <strong>{{ currentPage }}</strong> 页
        </span>
      </span>
    </div>
  </div>
</template>

<script>
import ArticleCard from './ArticleCard.vue'

export default {
  name: 'ArticleList',
  components: {
    ArticleCard
  },
  props: {
    articles: {
      type: Array,
      default: () => []
    },
    loading: {
      type: Boolean,
      default: false
    },
    loadingMore: {
      type: Boolean,
      default: false
    },
    hasMore: {
      type: Boolean,
      default: false
    },
    title: {
      type: String,
      default: ''
    },
    description: {
      type: String,
      default: ''
    },
    showHeader: {
      type: Boolean,
      default: true
    },
    showStats: {
      type: Boolean,
      default: true
    },
    showBackHome: {
      type: Boolean,
      default: true
    },
    emptyMessage: {
      type: String,
      default: ''
    },
    currentSort: {
      type: String,
      default: 'latest'
    },
    currentPage: {
      type: Number,
      default: 1
    },
    totalCount: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      sortOptions: [
        { label: '最新发布', value: 'latest' },
        { label: '最多阅读', value: 'popular' },
        { label: '最多点赞', value: 'likes' }
      ]
    }
  },
  methods: {
    handleSortChange(sortValue) {
      if (sortValue !== this.currentSort) {
        this.$emit('sort-change', sortValue)
      }
    },

    handleLoadMore() {
      this.$emit('load-more')
    }
  }
}
</script>

<style scoped>
.article-list {
  width: 100%;
}

/* 列表头部 */
.list-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 32px;
  padding-bottom: 16px;
  border-bottom: 2px solid #f4f5f5;
}

.header-left {
  flex: 1;
}

.list-title {
  font-size: 28px;
  font-weight: 700;
  color: #2e3135;
  margin: 0 0 8px 0;
}

.list-description {
  font-size: 16px;
  color: #8a919f;
  margin: 0;
}

.sort-options {
  display: flex;
  gap: 8px;
  align-items: center;
}

.sort-btn {
  background: #fff;
  border: 1px solid #e4e6ed;
  border-radius: 20px;
  padding: 8px 16px;
  font-size: 14px;
  color: #515767;
  cursor: pointer;
  transition: all 0.2s ease;
}

.sort-btn:hover {
  border-color: #1e80ff;
  color: #1e80ff;
}

.sort-btn.active {
  background: #1e80ff;
  border-color: #1e80ff;
  color: white;
}

/* 加载状态 */
.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
}

.loading-spinner {
  width: 32px;
  height: 32px;
  border: 3px solid #f3f3f3;
  border-top: 3px solid #1e80ff;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 16px;
}

.loading-spinner.small {
  width: 16px;
  height: 16px;
  border-width: 2px;
  margin-bottom: 0;
  margin-right: 8px;
}

.loading-text {
  color: #8a919f;
  font-size: 16px;
  margin: 0;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* 空状态 */
.empty-state {
  text-align: center;
  padding: 80px 20px;
}

.empty-icon {
  font-size: 64px;
  margin-bottom: 24px;
  opacity: 0.5;
}

.empty-title {
  font-size: 20px;
  color: #2e3135;
  margin-bottom: 12px;
}

.empty-description {
  font-size: 14px;
  color: #8a919f;
  line-height: 1.6;
  margin-bottom: 24px;
}

.back-home-btn {
  display: inline-block;
  background: #1e80ff;
  color: white;
  padding: 12px 24px;
  border-radius: 6px;
  text-decoration: none;
  font-size: 14px;
  transition: all 0.2s ease;
}

.back-home-btn:hover {
  background: #0066cc;
}

/* 文章网格 */
.articles-container {
  width: 100%;
}

.articles-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
  margin-bottom: 40px;
}

.article-item {
  transition: transform 0.2s ease;
}

.article-item:hover {
  transform: translateY(-2px);
}

/* 加载更多 */
.load-more-container {
  display: flex;
  justify-content: center;
  margin: 40px 0;
}

.load-more-btn {
  background: #fff;
  border: 1px solid #1e80ff;
  color: #1e80ff;
  padding: 12px 32px;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.load-more-btn:hover {
  background: #1e80ff;
  color: #fff;
}

.loading-more {
  display: flex;
  align-items: center;
  color: #8a919f;
  font-size: 14px;
}

/* 结束提示 */
.end-message {
  text-align: center;
  padding: 32px 0;
  color: #8a919f;
  font-size: 14px;
}

.end-icon {
  display: inline-block;
  margin-right: 8px;
}

/* 统计信息 */
.list-stats {
  margin-top: 32px;
  padding-top: 16px;
  border-top: 1px solid #f4f5f5;
  text-align: center;
}

.stats-text {
  color: #8a919f;
  font-size: 14px;
}

.stats-text strong {
  color: #2e3135;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .list-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }

  .list-title {
    font-size: 24px;
  }

  .sort-options {
    align-self: stretch;
    justify-content: flex-start;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }

  .sort-btn {
    white-space: nowrap;
    flex-shrink: 0;
  }

  .loading-container {
    padding: 60px 20px;
  }

  .empty-state {
    padding: 60px 20px;
  }

  .empty-icon {
    font-size: 48px;
  }

  .empty-title {
    font-size: 18px;
  }

  .articles-grid {
    gap: 16px;
  }

  .load-more-container {
    margin: 32px 0;
  }
}

/* 深色模式 */
.dark .list-header {
  border-bottom-color: #333;
}

.dark .list-title {
  color: #e0e0e0;
}

.dark .list-description {
  color: #b0b0b0;
}

.dark .sort-btn {
  background: #2a2a2a;
  border-color: #444;
  color: #b0b0b0;
}

.dark .sort-btn:hover {
  border-color: #1e80ff;
  color: #1e80ff;
}

.dark .sort-btn.active {
  background: #1e80ff;
  border-color: #1e80ff;
  color: #fff;
}

.dark .loading-text {
  color: #b0b0b0;
}

.dark .empty-title {
  color: #e0e0e0;
}

.dark .empty-description {
  color: #b0b0b0;
}

.dark .load-more-btn {
  background: #2a2a2a;
  border-color: #1e80ff;
  color: #1e80ff;
}

.dark .load-more-btn:hover {
  background: #1e80ff;
  color: #fff;
}

.dark .loading-more {
  color: #b0b0b0;
}

.dark .end-message {
  color: #b0b0b0;
}

.dark .list-stats {
  border-top-color: #333;
}

.dark .stats-text {
  color: #b0b0b0;
}
</style>