<template>
  <div class="post-detail" :class="{ 'mobile': isMobile }">
    <div class="container">
      <!-- 加载状态 -->
      <div v-if="articleLoading" class="loading-container">
        <div class="article-skeleton">
          <div class="skeleton skeleton--title"></div>
          <div class="skeleton skeleton--meta"></div>
          <div class="skeleton skeleton--content" v-for="i in 5" :key="i"></div>
        </div>
      </div>
      
      <!-- 文章内容 -->
      <article v-else-if="currentArticle" class="article-content">
        <!-- 文章头部 -->
        <header class="article-header">
          <div class="article-category">
            <span class="category-tag">{{ getCategoryLabel(currentArticle.category) }}</span>
          </div>
          
          <h1 class="article-title">{{ currentArticle.title }}</h1>
          
          <div class="article-meta">
            <div class="author-info">
              <UserAvatar 
                :user="currentArticle.author" 
                :size="40" 
                :clickable="false" 
              />
              <div class="author-details">
                <span class="author-name">{{ currentArticle.author.nickname }}</span>
                <div class="publish-info">
                  <!-- <span class="publish-time">{{ $timeFromNow(currentArticle.publishTime) }}</span> -->
                  <span class="publish-time">{{ currentArticle.publishTime ? currentArticle.publishTime.split('T')[0] : '2024-01-01' }}</span>
                  <!-- <span class="view-count">{{ $formatNumber(currentArticle.viewCount) }} 阅读</span> -->
                  <span class="view-count">{{ currentArticle.viewCount || 0 }} 阅读</span>
                </div>
              </div>
            </div>
            
            <div class="article-actions">
              <el-button 
                :type="currentArticle.liked ? 'primary' : 'default'"
                size="small"
                icon="el-icon-star-off"
                @click="handleLike"
                :loading="likeLoading"
              >
                {{ currentArticle.likeCount }}
              </el-button>
              
              <el-button 
                :type="currentArticle.collected ? 'warning' : 'default'"
                size="small"
                icon="el-icon-folder"
                @click="handleCollect"
                :loading="collectLoading"
              >
                {{ currentArticle.collectCount }}
              </el-button>
              
              <el-button 
                size="small"
                icon="el-icon-share"
                @click="handleShare"
              >
                分享
              </el-button>
            </div>
          </div>
          
          <!-- 标签 -->
          <div class="article-tags" v-if="currentArticle.tags && currentArticle.tags.length">
            <span 
              v-for="tag in currentArticle.tags" 
              :key="tag"
              class="tag"
            >
              #{{ tag }}
            </span>
          </div>
        </header>
        
        <!-- 文章正文 -->
        <div class="article-body">
          <div class="article-cover" v-if="currentArticle.cover">
            <img :src="currentArticle.cover" :alt="currentArticle.title" />
          </div>
          
          <div class="content-wrapper">
            <div 
              class="markdown-content" 
              v-html="formattedContent"
            ></div>
          </div>
        </div>
        
        <!-- 文章底部 -->
        <footer class="article-footer">
          <div class="article-stats">
            <div class="stat-item">
              <i class="el-icon-view"></i>
              <!-- <span>{{ $formatNumber(currentArticle.viewCount) }} 阅读</span> -->
              <span>{{ currentArticle.viewCount || 0 }} 阅读</span>
            </div>
            <div class="stat-item">
              <i class="el-icon-star-off"></i>
              <!-- <span>{{ $formatNumber(currentArticle.likeCount) }} 点赞</span> -->
              <span>{{ currentArticle.likeCount || 0 }} 点赞</span>
            </div>
            <div class="stat-item">
              <i class="el-icon-chat-line-square"></i>
              <!-- <span>{{ $formatNumber(currentArticle.commentCount) }} 评论</span> -->
              <span>{{ currentArticle.commentCount || 0 }} 评论</span>
            </div>
            <div class="stat-item">
              <i class="el-icon-folder"></i>
              <!-- <span>{{ $formatNumber(currentArticle.collectCount) }} 收藏</span> -->
              <span>{{ currentArticle.collectCount || 0 }} 收藏</span>
            </div>
          </div>
          
          <div class="article-actions-large">
            <el-button 
              :type="currentArticle.liked ? 'primary' : 'default'"
              size="medium"
              icon="el-icon-star-off"
              @click="handleLike"
              :loading="likeLoading"
            >
              {{ currentArticle.liked ? '已点赞' : '点赞' }}
            </el-button>
            
            <el-button 
              :type="currentArticle.collected ? 'warning' : 'default'"
              size="medium"
              icon="el-icon-folder"
              @click="handleCollect"
              :loading="collectLoading"
            >
              {{ currentArticle.collected ? '已收藏' : '收藏' }}
            </el-button>
          </div>
        </footer>
      </article>
      
      <!-- 错误状态 -->
      <div v-else class="error-state">
        <i class="el-icon-document-delete"></i>
        <p>文章不存在或已被删除</p>
        <el-button @click="$router.go(-1)">返回上一页</el-button>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import UserAvatar from '@/components/UserAvatar.vue'
import { ARTICLE_CATEGORIES } from '@/utils/constants'

export default {
  name: 'PostDetail',
  
  components: {
    UserAvatar
  },
  
  props: {
    id: {
      type: [String, Number],
      required: true
    }
  },
  
  data() {
    return {
      likeLoading: false,
      collectLoading: false
    }
  },
  
  computed: {
    ...mapGetters({
      isMobile: 'ui/isMobile',
      currentArticle: 'article/currentArticle',
      articleLoading: 'article/articleLoading'
    }),
    
    formattedContent() {
      if (!this.currentArticle || !this.currentArticle.content) {
        return ''
      }
      
      // 简单的Markdown转HTML处理
      return this.currentArticle.content
        .replace(/^# (.*$)/gm, '<h1>$1</h1>')
        .replace(/^## (.*$)/gm, '<h2>$1</h2>')
        .replace(/^### (.*$)/gm, '<h3>$1</h3>')
        .replace(/\*\*(.*)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*)\*/g, '<em>$1</em>')
        .replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre><code class="language-$1">$2</code></pre>')
        .replace(/`([^`]+)`/g, '<code>$1</code>')
        .replace(/\n/g, '<br>')
    }
  },
  
  watch: {
    id: {
      handler(newId) {
        if (newId) {
          this.loadArticle()
        }
      },
      immediate: true
    }
  },
  
  created() {
    this.loadArticle()
  },
  
  methods: {
    ...mapActions({
      fetchArticleDetail: 'article/fetchArticleDetail',
      likeArticle: 'article/likeArticle',
      collectArticle: 'article/collectArticle'
    }),
    
    async loadArticle() {
      try {
        await this.fetchArticleDetail(this.id)
        
        // 设置页面标题
        if (this.currentArticle) {
          document.title = `${this.currentArticle.title} - 技术博客`
        }
      } catch (error) {
        this.$error('文章加载失败')
      }
    },
    
    getCategoryLabel(category) {
      const categoryItem = ARTICLE_CATEGORIES.find(cat => cat.value === category)
      return categoryItem ? categoryItem.label : category
    },
    
    async handleLike() {
      if (!this.currentArticle) return
      
      this.likeLoading = true
      try {
        await this.likeArticle(this.currentArticle.id)
        this.$success(this.currentArticle.liked ? '点赞成功' : '取消点赞')
      } catch (error) {
        this.$error('操作失败，请稍后重试')
      } finally {
        this.likeLoading = false
      }
    },
    
    async handleCollect() {
      if (!this.currentArticle) return
      
      this.collectLoading = true
      try {
        await this.collectArticle(this.currentArticle.id)
        this.$success(this.currentArticle.collected ? '收藏成功' : '取消收藏')
      } catch (error) {
        this.$error('操作失败，请稍后重试')
      } finally {
        this.collectLoading = false
      }
    },
    
    handleShare() {
      const url = window.location.href
      const title = this.currentArticle.title
      
      if (navigator.share) {
        navigator.share({
          title,
          url
        })
      } else {
        // 复制链接到剪贴板
        if (navigator.clipboard) {
          navigator.clipboard.writeText(url)
          this.$success('链接已复制到剪贴板')
        } else {
          // 降级方案
          const textarea = document.createElement('textarea')
          textarea.value = url
          document.body.appendChild(textarea)
          textarea.select()
          document.execCommand('copy')
          document.body.removeChild(textarea)
          this.$success('链接已复制到剪贴板')
        }
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.post-detail {
  min-height: 100vh;
  background: var(--bg-secondary);
  padding: var(--spacing-lg) 0;
  
  &.mobile {
    padding: var(--spacing-md) 0;
  }
}

.loading-container {
  display: flex;
  justify-content: center;
  padding: var(--spacing-2xl);
}

.article-skeleton {
  width: 100%;
  max-width: 800px;
  
  .skeleton--title {
    height: 40px;
    width: 80%;
    margin-bottom: var(--spacing-lg);
  }
  
  .skeleton--meta {
    height: 20px;
    width: 60%;
    margin-bottom: var(--spacing-xl);
  }
  
  .skeleton--content {
    height: 16px;
    width: 100%;
    margin-bottom: var(--spacing-md);
    
    &:last-child {
      width: 70%;
    }
  }
}

.article-content {
  max-width: 800px;
  margin: 0 auto;
  background: var(--bg-primary);
  border-radius: var(--border-radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-light);
}

.article-header {
  padding: var(--spacing-2xl);
  border-bottom: 1px solid var(--border-light);
  
  @media (max-width: 768px) {
    padding: var(--spacing-lg);
  }
}

.article-category {
  margin-bottom: var(--spacing-md);
}

.category-tag {
  display: inline-block;
  padding: 4px 12px;
  background: var(--primary-light);
  color: var(--primary-color);
  border-radius: var(--border-radius-full);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
}

.article-title {
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-bold);
  color: var(--text-primary);
  line-height: var(--line-height-tight);
  margin: 0 0 var(--spacing-lg) 0;
  
  @media (max-width: 768px) {
    font-size: var(--font-size-2xl);
  }
}

.article-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-lg);
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--spacing-md);
  }
}

.author-info {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

.author-details {
  .author-name {
    display: block;
    font-weight: var(--font-weight-medium);
    color: var(--text-primary);
    margin-bottom: 2px;
  }
  
  .publish-info {
    display: flex;
    gap: var(--spacing-md);
    color: var(--text-tertiary);
    font-size: var(--font-size-sm);
  }
}

.article-actions {
  display: flex;
  gap: var(--spacing-sm);
  
  @media (max-width: 768px) {
    align-self: stretch;
  }
}

.article-tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-sm);
}

.tag {
  color: var(--primary-color);
  font-size: var(--font-size-sm);
  padding: 2px 8px;
  background: var(--primary-light);
  border-radius: var(--border-radius-base);
}

.article-body {
  .article-cover {
    img {
      width: 100%;
      height: 300px;
      object-fit: cover;
    }
  }
  
  .content-wrapper {
    padding: var(--spacing-2xl);
    
    @media (max-width: 768px) {
      padding: var(--spacing-lg);
    }
  }
}

.markdown-content {
  line-height: var(--line-height-relaxed);
  color: var(--text-primary);
  
  :deep(h1), :deep(h2), :deep(h3) {
    margin: var(--spacing-xl) 0 var(--spacing-lg) 0;
    color: var(--text-primary);
  }
  
  :deep(h1) {
    font-size: var(--font-size-2xl);
    border-bottom: 2px solid var(--border-light);
    padding-bottom: var(--spacing-md);
  }
  
  :deep(h2) {
    font-size: var(--font-size-xl);
  }
  
  :deep(h3) {
    font-size: var(--font-size-lg);
  }
  
  :deep(p) {
    margin: var(--spacing-md) 0;
  }
  
  :deep(code) {
    background: var(--bg-tertiary);
    padding: 2px 6px;
    border-radius: var(--border-radius-sm);
    font-family: var(--font-family-mono);
    font-size: 0.9em;
  }
  
  :deep(pre) {
    background: var(--bg-tertiary);
    padding: var(--spacing-lg);
    border-radius: var(--border-radius-base);
    overflow-x: auto;
    margin: var(--spacing-lg) 0;
    
    code {
      background: none;
      padding: 0;
    }
  }
  
  :deep(strong) {
    font-weight: var(--font-weight-bold);
  }
  
  :deep(em) {
    font-style: italic;
  }
}

.article-footer {
  padding: var(--spacing-2xl);
  border-top: 1px solid var(--border-light);
  
  @media (max-width: 768px) {
    padding: var(--spacing-lg);
  }
}

.article-stats {
  display: flex;
  justify-content: center;
  gap: var(--spacing-xl);
  margin-bottom: var(--spacing-xl);
  
  @media (max-width: 768px) {
    gap: var(--spacing-lg);
  }
}

.stat-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  color: var(--text-tertiary);
  font-size: var(--font-size-sm);
  
  i {
    font-size: var(--font-size-base);
  }
}

.article-actions-large {
  display: flex;
  justify-content: center;
  gap: var(--spacing-lg);
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: var(--spacing-md);
  }
}

.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-3xl);
  color: var(--text-tertiary);
  
  i {
    font-size: 64px;
    margin-bottom: var(--spacing-lg);
  }
  
  p {
    font-size: var(--font-size-lg);
    margin-bottom: var(--spacing-lg);
  }
}
</style>