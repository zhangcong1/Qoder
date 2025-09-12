<template>
  <article class="article-card" @click="navigateToArticle">
    <!-- 文章封面 -->
    <div v-if="article.cover" class="article-cover">
      <img 
        :src="article.cover" 
        :alt="article.title"
        class="cover-image"
        @error="handleImageError"
      />
      <div class="cover-overlay">
        <span class="read-more">阅读全文</span>
      </div>
    </div>

    <!-- 文章内容 -->
    <div class="article-content">
      <!-- 文章标题 -->
      <h2 class="article-title">
        <router-link :to="`/article/${article.id}`" class="title-link">
          {{ article.title }}
        </router-link>
      </h2>

      <!-- 文章摘要 -->
      <p class="article-summary">
        {{ article.summary }}
      </p>

      <!-- 文章标签 -->
      <div class="article-tags">
        <router-link
          v-for="tag in article.tags"
          :key="tag"
          :to="`/tag/${tag}`"
          class="tag"
          @click.stop
        >
          {{ tag }}
        </router-link>
      </div>

      <!-- 文章元信息 -->
      <div class="article-meta">
        <!-- 作者信息 -->
        <div class="author-info">
          <img 
            :src="article.author.avatar" 
            :alt="article.author.name"
            class="author-avatar"
          />
          <div class="author-details">
            <span class="author-name">{{ article.author.name }}</span>
            <span class="author-level">{{ article.author.level }}</span>
          </div>
        </div>

        <!-- 发布时间 -->
        <div class="publish-info">
          <span class="publish-time">{{ formatTime(article.publishTime) }}</span>
          <span class="category">
            <router-link 
              :to="`/category/${article.category.slug}`"
              class="category-link"
              @click.stop
            >
              {{ article.category.name }}
            </router-link>
          </span>
        </div>
      </div>

      <!-- 文章统计和操作 -->
      <div class="article-actions">
        <div class="stats">
          <span class="stat-item">
            <span class="stat-icon">👁</span>
            <span class="stat-text">{{ formatNumber(article.viewCount) }}</span>
          </span>
          <span class="stat-item">
            <span class="stat-icon">💬</span>
            <span class="stat-text">{{ formatNumber(article.commentCount) }}</span>
          </span>
        </div>

        <div class="action-buttons">
          <button 
            class="action-btn like-btn"
            :class="{ 'active': article.isLiked }"
            @click.stop="handleLike"
            :title="article.isLiked ? '取消点赞' : '点赞'"
          >
            <span class="action-icon">{{ article.isLiked ? '❤️' : '🤍' }}</span>
            <span class="action-text">{{ formatNumber(article.likeCount) }}</span>
          </button>

          <button 
            class="action-btn bookmark-btn"
            :class="{ 'active': article.isBookmarked }"
            @click.stop="handleBookmark"
            :title="article.isBookmarked ? '取消收藏' : '收藏'"
          >
            <span class="action-icon">{{ article.isBookmarked ? '🔖' : '📑' }}</span>
            <span class="action-text">{{ formatNumber(article.bookmarkCount) }}</span>
          </button>

          <button 
            class="action-btn share-btn"
            @click.stop="handleShare"
            title="分享文章"
          >
            <span class="action-icon">📤</span>
            <span class="action-text">分享</span>
          </button>
        </div>
      </div>
    </div>
  </article>
</template>

<script>
import { mapActions } from 'vuex'

export default {
  name: 'ArticleCard',
  props: {
    article: {
      type: Object,
      required: true,
      validator(article) {
        return article && 
               typeof article.id === 'number' &&
               typeof article.title === 'string' &&
               typeof article.summary === 'string' &&
               article.author &&
               article.category &&
               Array.isArray(article.tags)
      }
    }
  },
  methods: {
    ...mapActions('article', ['toggleLike', 'toggleBookmark']),
    ...mapActions('ui', ['showToast']),

    navigateToArticle() {
      this.$router.push(`/article/${this.article.id}`)
    },

    async handleLike() {
      try {
        const isLiked = await this.toggleLike(this.article.id)
        this.showToast({
          message: isLiked ? '点赞成功' : '取消点赞',
          type: 'success',
          duration: 2000
        })
      } catch (error) {
        this.showToast({
          message: '操作失败，请重试',
          type: 'error'
        })
      }
    },

    async handleBookmark() {
      try {
        const isBookmarked = await this.toggleBookmark(this.article.id)
        this.showToast({
          message: isBookmarked ? '收藏成功' : '取消收藏',
          type: 'success',
          duration: 2000
        })
      } catch (error) {
        this.showToast({
          message: '操作失败，请重试',
          type: 'error'
        })
      }
    },

    async handleShare() {
      const url = `${window.location.origin}/article/${this.article.id}`
      const title = this.article.title
      
      if (navigator.share) {
        try {
          await navigator.share({
            title,
            text: this.article.summary,
            url
          })
        } catch (error) {
          // 用户取消分享或其他错误
          if (error.name !== 'AbortError') {
            this.fallbackShare(url, title)
          }
        }
      } else {
        this.fallbackShare(url, title)
      }
    },

    fallbackShare(url, title) {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(() => {
          this.showToast({
            message: '链接已复制到剪贴板',
            type: 'success'
          })
        }).catch(() => {
          this.showShareDialog(url, title)
        })
      } else {
        this.showShareDialog(url, title)
      }
    },

    showShareDialog(url, title) {
      // 简单的分享对话框
      const shareText = `${title}\n${url}`
      prompt('请复制以下链接进行分享：', shareText)
    },

    formatTime(timeString) {
      const now = new Date()
      const publishTime = new Date(timeString)
      const diff = now - publishTime
      
      const minutes = Math.floor(diff / (1000 * 60))
      const hours = Math.floor(diff / (1000 * 60 * 60))
      const days = Math.floor(diff / (1000 * 60 * 60 * 24))
      
      if (minutes < 60) {
        return `${minutes} 分钟前`
      } else if (hours < 24) {
        return `${hours} 小时前`
      } else if (days < 7) {
        return `${days} 天前`
      } else {
        return publishTime.toLocaleDateString('zh-CN', {
          year: 'numeric',
          month: 'short',
          day: 'numeric'
        })
      }
    },

    formatNumber(num) {
      if (num >= 10000) {
        return (num / 10000).toFixed(1) + 'w'
      } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'k'
      }
      return num.toString()
    },

    handleImageError(event) {
      // 图片加载失败时的处理
      event.target.style.display = 'none'
      event.target.parentElement.style.display = 'none'
    }
  }
}
</script>

<style scoped>
.article-card {
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s;
  cursor: pointer;
  margin-bottom: 24px;
}

.article-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

/* 文章封面 */
.article-cover {
  position: relative;
  width: 100%;
  height: 200px;
  overflow: hidden;
}

.cover-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.article-card:hover .cover-image {
  transform: scale(1.05);
}

.cover-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s;
}

.article-card:hover .cover-overlay {
  opacity: 1;
}

.read-more {
  color: #fff;
  font-size: 16px;
  font-weight: 500;
  padding: 8px 16px;
  background: rgba(30, 128, 255, 0.8);
  border-radius: 20px;
  backdrop-filter: blur(4px);
}

/* 文章内容 */
.article-content {
  padding: 20px;
}

.article-title {
  margin: 0 0 12px 0;
  font-size: 20px;
  font-weight: 600;
  line-height: 1.4;
}

.title-link {
  color: #2e3135;
  text-decoration: none;
  transition: color 0.2s;
}

.title-link:hover {
  color: #1e80ff;
}

.article-summary {
  color: #8a919f;
  font-size: 14px;
  line-height: 1.6;
  margin: 0 0 16px 0;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* 标签 */
.article-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.tag {
  padding: 4px 8px;
  background: #f0f9ff;
  color: #1e80ff;
  text-decoration: none;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  transition: all 0.2s;
}

.tag:hover {
  background: #1e80ff;
  color: #fff;
  transform: translateY(-1px);
}

/* 文章元信息 */
.article-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid #f4f5f5;
}

.author-info {
  display: flex;
  align-items: center;
}

.author-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  margin-right: 10px;
}

.author-details {
  display: flex;
  flex-direction: column;
}

.author-name {
  font-size: 14px;
  font-weight: 500;
  color: #2e3135;
  margin-bottom: 2px;
}

.author-level {
  font-size: 12px;
  color: #8a919f;
}

.publish-info {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  text-align: right;
}

.publish-time {
  font-size: 12px;
  color: #8a919f;
  margin-bottom: 2px;
}

.category-link {
  font-size: 12px;
  color: #1e80ff;
  text-decoration: none;
  padding: 2px 6px;
  background: #f0f9ff;
  border-radius: 8px;
  transition: all 0.2s;
}

.category-link:hover {
  background: #1e80ff;
  color: #fff;
}

/* 文章操作 */
.article-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.stats {
  display: flex;
  gap: 16px;
}

.stat-item {
  display: flex;
  align-items: center;
  font-size: 12px;
  color: #8a919f;
}

.stat-icon {
  margin-right: 4px;
}

.action-buttons {
  display: flex;
  gap: 8px;
}

.action-btn {
  display: flex;
  align-items: center;
  padding: 6px 12px;
  background: transparent;
  border: 1px solid #e4e6ea;
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 12px;
  color: #8a919f;
}

.action-btn:hover {
  background: #f4f5f5;
  border-color: #1e80ff;
  color: #1e80ff;
}

.action-btn.active {
  background: #f0f9ff;
  border-color: #1e80ff;
  color: #1e80ff;
}

.like-btn.active {
  background: #fff5f5;
  border-color: #ef4444;
  color: #ef4444;
}

.bookmark-btn.active {
  background: #fffbeb;
  border-color: #f59e0b;
  color: #f59e0b;
}

.action-icon {
  margin-right: 4px;
}

.action-text {
  font-size: 12px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .article-content {
    padding: 16px;
  }

  .article-title {
    font-size: 18px;
  }

  .article-meta {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }

  .publish-info {
    align-items: flex-start;
    text-align: left;
  }

  .article-actions {
    flex-direction: column;
    gap: 12px;
    align-items: flex-start;
  }

  .action-buttons {
    width: 100%;
    justify-content: space-between;
  }
}

@media (max-width: 480px) {
  .article-cover {
    height: 160px;
  }

  .article-content {
    padding: 12px;
  }

  .article-title {
    font-size: 16px;
  }

  .article-summary {
    -webkit-line-clamp: 2;
  }

  .author-avatar {
    width: 32px;
    height: 32px;
  }

  .stats {
    gap: 12px;
  }

  .action-buttons {
    gap: 6px;
  }

  .action-btn {
    padding: 4px 8px;
    font-size: 11px;
  }
}

/* 深色模式 */
.dark .article-card {
  background: #2a2a2a;
  border: 1px solid #333;
}

.dark .title-link {
  color: #e0e0e0;
}

.dark .title-link:hover {
  color: #1e80ff;
}

.dark .article-summary {
  color: #b0b0b0;
}

.dark .author-name {
  color: #e0e0e0;
}

.dark .article-meta {
  border-bottom-color: #333;
}

.dark .action-btn {
  border-color: #333;
  color: #b0b0b0;
}

.dark .action-btn:hover {
  background: #333;
  border-color: #1e80ff;
  color: #1e80ff;
}

.dark .tag {
  background: rgba(30, 128, 255, 0.1);
  color: #1e80ff;
}

.dark .category-link {
  background: rgba(30, 128, 255, 0.1);
}
</style>