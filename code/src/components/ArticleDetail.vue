<template>
  <div class="article-detail" v-if="article">
    <!-- 文章头部 -->
    <header class="article-header">
      <nav class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>></span>
        <router-link :to="`/category/${article.category.slug}`">
          {{ article.category.name }}
        </router-link>
        <span>></span>
        <span>{{ article.title }}</span>
      </nav>

      <h1 class="article-title">{{ article.title }}</h1>

      <div class="article-meta">
        <div class="author-info">
          <img :src="article.author.avatar" :alt="article.author.name" />
          <div>
            <span class="author-name">{{ article.author.name }}</span>
            <span class="author-level">{{ article.author.level }}</span>
          </div>
        </div>
        <div class="publish-info">
          <span>发布于 {{ formatTime(article.publishTime) }}</span>
          <div class="stats">
            <span>👁 {{ formatNumber(article.viewCount) }}</span>
            <span>💬 {{ formatNumber(totalComments) }}</span>
          </div>
        </div>
      </div>

      <div class="article-tags">
        <router-link
          v-for="tag in article.tags"
          :key="tag"
          :to="`/tag/${tag}`"
          class="tag"
        >
          {{ tag }}
        </router-link>
      </div>
    </header>

    <!-- 文章内容 -->
    <main class="article-main">
      <div class="article-content" v-html="formattedContent"></div>
      
      <div class="article-actions">
        <button 
          class="action-btn"
          :class="{ 'active': article.isLiked }"
          @click="handleLike"
        >
          {{ article.isLiked ? '❤️' : '🤍' }} {{ formatNumber(article.likeCount) }}
        </button>
        <button 
          class="action-btn"
          :class="{ 'active': article.isBookmarked }"
          @click="handleBookmark"
        >
          {{ article.isBookmarked ? '🔖' : '📑' }} {{ formatNumber(article.bookmarkCount) }}
        </button>
        <button class="action-btn" @click="handleShare">
          📤 分享
        </button>
      </div>
    </main>

    <!-- 评论区 -->
    <section class="comments-section">
      <SimpleCommentSystem 
        v-if="article"
        :article-id="article.id"
      />
      <div v-else class="comment-loading">
        正在加载文章...
      </div>
    </section>
  </div>

  <div v-else-if="loading" class="loading-state">
    <div class="loading-spinner"></div>
    <p>正在加载文章...</p>
  </div>
</template>

<script>
import { mapState, mapGetters, mapActions } from 'vuex'
import SimpleCommentSystem from './SimpleCommentSystem.vue'

export default {
  name: 'ArticleDetail',
  components: {
    SimpleCommentSystem
  },
  props: {
    id: {
      type: Number,
      required: true
    }
  },
  data() {
    return {
      loading: false
    }
  },
  computed: {
    ...mapState('article', ['currentArticle']),
    ...mapState('comment', ['pagination']),
    ...mapGetters('user', ['isAuthenticated', 'currentUser']),
    
    article() {
      return this.currentArticle
    },

    totalComments() {
      return this.pagination.total || this.article?.commentCount || 0
    },

    formattedContent() {
      if (!this.article?.content) return ''
      return this.article.content
        .replace(/^# (.*$)/gm, '<h1>$1</h1>')
        .replace(/^## (.*$)/gm, '<h2>$1</h2>')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>')
        .replace(/\n\n/g, '</p><p>')
        .replace(/\n/g, '<br>')
        .replace(/^/, '<p>')
        .replace(/$/, '</p>')
    }
  },
  methods: {
    ...mapActions('article', ['fetchArticleDetail', 'toggleLike', 'toggleBookmark']),
    ...mapActions('ui', ['showToast']),

    async loadArticle() {
      console.log('Loading article with id:', this.id)
      this.loading = true
      try {
        await this.fetchArticleDetail(this.id)
        console.log('Article loaded:', this.article)
        // 评论数据由 CommentList 组件自动加载
      } catch (error) {
        console.error('加载文章失败:', error)
        this.showToast({ message: '加载文章失败，请稍后重试', type: 'error' })
      } finally {
        this.loading = false
      }
    },

    loadComments() {
      // 删除这个方法，评论由 CommentList 组件处理
    },

    async handleLike() {
      const isLiked = await this.toggleLike(this.article.id)
      this.showToast({ message: isLiked ? '点赞成功' : '取消点赞', type: 'success' })
    },

    async handleBookmark() {
      const isBookmarked = await this.toggleBookmark(this.article.id)
      this.showToast({ message: isBookmarked ? '收藏成功' : '取消收藏', type: 'success' })
    },

    async handleShare() {
      try {
        const url = window.location.href
        if (navigator.clipboard) {
          await navigator.clipboard.writeText(url)
          this.showToast({ message: '链接已复制到剪贴板', type: 'success' })
        } else {
          // 降级处理：提示用户手动复制
          this.showToast({ message: '请手动复制链接：' + url, type: 'info' })
        }
      } catch (error) {
        console.error('复制链接失败:', error)
        this.showToast({ message: '复制失败，请手动复制链接', type: 'error' })
      }
    },

    handleCommentAdded() {
      // 评论添加成功后的处理，可以用来更新文章的评论数
      this.showToast({ message: '评论发布成功！', type: 'success' })
    },

    formatTime(timeString) {
      return new Date(timeString).toLocaleDateString('zh-CN', {
        year: 'numeric', month: 'long', day: 'numeric'
      })
    },

    formatNumber(num) {
      if (num >= 10000) return (num / 10000).toFixed(1) + 'w'
      if (num >= 1000) return (num / 1000).toFixed(1) + 'k'
      return num.toString()
    }
  },
  async created() {
    await this.loadArticle()
  }
}
</script>

<style scoped>
.article-detail {
  max-width: 800px;
  margin: 0 auto;
  padding: 0 20px;
}

.article-header {
  padding: 32px 0;
  border-bottom: 1px solid #f4f5f5;
  margin-bottom: 32px;
}

.breadcrumb {
  font-size: 14px;
  color: #8a919f;
  margin-bottom: 24px;
}

.breadcrumb a {
  color: #8a919f;
  text-decoration: none;
}

.article-title {
  font-size: 32px;
  font-weight: 700;
  color: #2e3135;
  margin: 0 0 24px 0;
}

.article-meta {
  display: flex;
  justify-content: space-between;
  margin-bottom: 24px;
}

.author-info {
  display: flex;
  align-items: center;
}

.author-info img {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  margin-right: 12px;
}

.author-name {
  display: block;
  font-weight: 600;
}

.author-level {
  font-size: 13px;
  color: #8a919f;
}

.article-tags {
  display: flex;
  gap: 8px;
}

.tag {
  padding: 6px 12px;
  background: #f0f9ff;
  color: #1e80ff;
  text-decoration: none;
  border-radius: 16px;
  font-size: 13px;
}

.article-content {
  font-size: 16px;
  line-height: 1.8;
  margin-bottom: 32px;
}

.article-actions {
  display: flex;
  justify-content: center;
  gap: 16px;
  padding: 24px 0;
  border-top: 1px solid #f4f5f5;
}

.action-btn {
  padding: 12px 24px;
  background: #fff;
  border: 2px solid #e4e6ea;
  border-radius: 25px;
  cursor: pointer;
  transition: all 0.2s;
}

.action-btn:hover {
  border-color: #1e80ff;
  color: #1e80ff;
}

.action-btn.active {
  background: #f0f9ff;
  border-color: #1e80ff;
  color: #1e80ff;
}

.comments-section {
  margin-top: 48px;
}

.loading-state {
  text-align: center;
  padding: 60px 20px;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #f4f5f5;
  border-top: 3px solid #1e80ff;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 16px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
</style>