<template>
  <div 
    class="article-card"
    :class="{ 'mobile': isMobile, 'compact': compact }"
    @click="navigateToDetail"
  >
    <!-- 文章封面图 -->
    <div v-if="article.cover && !compact" class="article-cover">
      <img 
        v-lazy="article.cover"
        :alt="article.title"
        class="cover-image"
      >
      <div v-if="article.isTop" class="top-badge">
        <i class="el-icon-top"></i>
        置顶
      </div>
    </div>
    
    <!-- 文章内容 -->
    <div class="article-content">
      <!-- 文章标题 -->
      <h3 class="article-title">
        <router-link :to="`/post/${article.id}`">
          {{ article.title }}
        </router-link>
      </h3>
      
      <!-- 文章摘要 -->
      <p v-if="!compact" class="article-summary">
        {{ article.summary || $truncate(article.content, 120) }}
      </p>
      
      <!-- 文章标签 -->
      <div v-if="article.tags && article.tags.length > 0" class="article-tags">
        <span
          v-for="tag in article.tags.slice(0, 3)"
          :key="tag"
          class="tag"
        >
          {{ tag }}
        </span>
      </div>
      
      <!-- 文章元信息 -->
      <div class="article-meta">
        <!-- 作者信息 -->
        <div class="author-info" v-if="showAuthor">
          <UserAvatar 
            :user="article.author" 
            :size="24"
            @click.stop="$router.push(`/user/${article.author.id}`)"
          />
          <router-link 
            :to="`/user/${article.author.id}`"
            class="author-name"
            @click.stop
          >
            {{ article.author.nickname || article.author.username }}
          </router-link>
        </div>
        
        <!-- 时间和分类 -->
        <div class="meta-right">
          <span class="publish-time">
            <!-- {{ $timeFromNow(article.publishTime) }} -->
            {{ article.publishTime ? article.publishTime.split('T')[0] : '2024-01-01' }}
          </span>
          <span v-if="article.category" class="category">
            {{ getCategoryLabel(article.category) }}
          </span>
        </div>
      </div>
      
      <!-- 统计信息 -->
      <div class="article-stats">
        <div class="stat-item">
          <i class="el-icon-view"></i>
          <!-- {{ $formatNumber(article.viewCount) }} -->
          {{ article.viewCount || 0 }}
        </div>
        <div 
          class="stat-item action-item"
          :class="{ 'active': article.liked }"
          @click.stop="handleLike"
        >
          <i :class="article.liked ? 'el-icon-heart-solid' : 'el-icon-heart'"></i>
          <!-- {{ $formatNumber(article.likeCount) }} -->
          {{ article.likeCount || 0 }}
        </div>
        <div class="stat-item">
          <i class="el-icon-chat-dot-round"></i>
          <!-- {{ $formatNumber(article.commentCount) }} -->
          {{ article.commentCount || 0 }}
        </div>
        <div 
          class="stat-item action-item"
          :class="{ 'active': article.collected }"
          @click.stop="handleCollect"
        >
          <i :class="article.collected ? 'el-icon-star-on' : 'el-icon-star-off'"></i>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex'
import UserAvatar from './UserAvatar.vue'
import { ARTICLE_CATEGORIES } from '@/utils/constants'

export default {
  name: 'ArticleCard',
  
  components: {
    UserAvatar
  },
  
  props: {
    article: {
      type: Object,
      required: true
    },
    showAuthor: {
      type: Boolean,
      default: true
    },
    compact: {
      type: Boolean,
      default: false
    }
  },
  
  computed: {
    ...mapGetters({
      isMobile: 'ui/isMobile',
      isLogin: 'user/isLogin'
    })
  },
  
  methods: {
    ...mapActions({
      likeArticle: 'article/likeArticle',
      collectArticle: 'article/collectArticle'
    }),
    
    getCategoryLabel(category) {
      const categoryItem = ARTICLE_CATEGORIES.find(cat => cat.value === category)
      return categoryItem ? categoryItem.label : category
    },
    
    navigateToDetail() {
      this.$router.push(`/post/${this.article.id}`)
      this.$emit('click', this.article)
    },
    
    async handleLike() {
      if (!this.isLogin) {
        this.$toLogin()
        return
      }
      
      try {
        await this.likeArticle(this.article.id)
        this.$emit('like', this.article.id)
      } catch (error) {
        this.$error('操作失败，请稍后重试')
      }
    },
    
    async handleCollect() {
      if (!this.isLogin) {
        this.$toLogin()
        return
      }
      
      try {
        await this.collectArticle(this.article.id)
        this.$emit('collect', this.article.id)
      } catch (error) {
        this.$error('操作失败，请稍后重试')
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.article-card {
  background: var(--bg-primary);
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  overflow: hidden;
  transition: all 0.3s ease;
  cursor: pointer;
  border: 1px solid var(--border-light);
  
  &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
    transform: translateY(-2px);
  }
  
  &.mobile {
    border-radius: 6px;
    margin-bottom: var(--spacing-md);
  }
  
  &.compact {
    .article-content {
      padding: var(--spacing-md);
    }
    
    .article-title {
      font-size: 16px;
      margin-bottom: var(--spacing-sm);
    }
  }
}

.article-cover {
  position: relative;
  height: 180px;
  overflow: hidden;
  
  .cover-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }
  
  &:hover .cover-image {
    transform: scale(1.05);
  }
  
  .top-badge {
    position: absolute;
    top: 12px;
    left: 12px;
    background: var(--primary-color);
    color: white;
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 500;
    display: flex;
    align-items: center;
    gap: 4px;
    
    i {
      font-size: 12px;
    }
  }
}

.article-content {
  padding: var(--spacing-lg);
}

.article-title {
  margin: 0 0 var(--spacing-md) 0;
  font-size: 18px;
  font-weight: 600;
  line-height: 1.4;
  
  a {
    color: var(--text-primary);
    text-decoration: none;
    
    &:hover {
      color: var(--primary-color);
    }
  }
}

.article-summary {
  color: var(--text-secondary);
  line-height: 1.6;
  margin: 0 0 var(--spacing-md) 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.article-tags {
  margin-bottom: var(--spacing-md);
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-xs);
}

.tag {
  padding: 2px 6px;
  background: var(--bg-tertiary);
  color: var(--text-tertiary);
  text-decoration: none;
  font-size: 12px;
  border-radius: 3px;
  transition: all 0.2s ease;
  
  &:hover {
    background: var(--primary-color);
    color: white;
  }
}

.article-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--spacing-md);
  font-size: 14px;
}

.author-info {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  
  .author-name {
    color: var(--text-secondary);
    text-decoration: none;
    font-weight: 500;
    
    &:hover {
      color: var(--primary-color);
    }
  }
}

.meta-right {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  font-size: 12px;
  color: var(--text-tertiary);
  
  .category a {
    color: var(--text-tertiary);
    text-decoration: none;
    
    &:hover {
      color: var(--primary-color);
    }
  }
}

.article-stats {
  display: flex;
  align-items: center;
  gap: var(--spacing-lg);
  font-size: 14px;
  color: var(--text-tertiary);
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 4px;
  
  i {
    font-size: 14px;
  }
  
  &.action-item {
    cursor: pointer;
    transition: color 0.2s ease;
    
    &:hover {
      color: var(--primary-color);
    }
    
    &.active {
      color: var(--primary-color);
    }
  }
}

// 响应式适配
@media (max-width: 768px) {
  .article-card {
    .article-content {
      padding: var(--spacing-md);
    }
    
    .article-title {
      font-size: 16px;
    }
    
    .article-meta {
      flex-direction: column;
      align-items: flex-start;
      gap: var(--spacing-sm);
    }
    
    .article-stats {
      gap: var(--spacing-md);
    }
  }
}
</style>