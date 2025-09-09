<template>
  <div class="sidebar">
    <!-- 用户信息卡片 -->
    <div v-if="isLogin" class="sidebar-card user-card">
      <div class="user-info">
        <UserAvatar :user="userInfo" :size="48" />
        <div class="user-details">
          <h4 class="user-name">{{ userInfo.nickname || userInfo.username }}</h4>
          <p class="user-bio">{{ userInfo.bio || '这个人很懒，什么都没留下' }}</p>
        </div>
      </div>
      <div class="user-stats">
        <div class="stat-item">
          <!-- <span class="stat-value">{{ $formatNumber(userInfo.articlesCount || 0) }}</span> -->
          <span class="stat-value">{{ userInfo.articlesCount || 0 }}</span>
          <span class="stat-label">文章</span>
        </div>
        <div class="stat-item">
          <!-- <span class="stat-value">{{ $formatNumber(userInfo.followersCount || 0) }}</span> -->
          <span class="stat-value">{{ userInfo.followersCount || 0 }}</span>
          <span class="stat-label">关注者</span>
        </div>
        <div class="stat-item">
          <!-- <span class="stat-value">{{ $formatNumber(userInfo.followingCount || 0) }}</span> -->
          <span class="stat-value">{{ userInfo.followingCount || 0 }}</span>
          <span class="stat-label">关注</span>
        </div>
      </div>
      <el-button type="primary" size="small" @click="$router.push('/write')" block>
        <i class="el-icon-edit"></i>
        写文章
      </el-button>
    </div>
    
    <!-- 登录提示卡片 -->
    <div v-else class="sidebar-card login-card">
      <div class="login-content">
        <h4>欢迎来到技术博客</h4>
        <p>登录后可以关注喜欢的作者，收藏精彩文章</p>
        <div class="login-actions">
          <el-button type="primary" @click="$router.push('/login')" size="small">
            登录
          </el-button>
          <el-button @click="$router.push('/register')" size="small">
            注册
          </el-button>
        </div>
      </div>
    </div>
    
    <!-- 热门标签 -->
    <div class="sidebar-card tags-card">
      <div class="card-header">
        <h3 class="card-title">
          <i class="el-icon-price-tag"></i>
          热门标签
        </h3>
        <router-link to="/tags" class="more-link">更多</router-link>
      </div>
      <div class="tags-container">
        <router-link
          v-for="tag in hotTags.slice(0, 20)"
          :key="tag.id"
          :to="`/tag/${tag.name}`"
          class="tag-item"
          :style="{ backgroundColor: getTagColor(tag.id) }"
        >
          {{ tag.name }}
          <!-- <span class="tag-count">{{ $formatNumber(tag.articleCount) }}</span> -->
          <span class="tag-count">{{ tag.count || tag.articleCount || 0 }}</span>
        </router-link>
      </div>
      
      <!-- 标签骨架屏 -->
      <div v-if="tagsLoading" class="tags-skeleton">
        <div v-for="i in 12" :key="i" class="skeleton skeleton--tag"></div>
      </div>
    </div>
    
    <!-- 推荐作者 -->
    <div class="sidebar-card authors-card">
      <div class="card-header">
        <h3 class="card-title">
          <i class="el-icon-user-solid"></i>
          推荐作者
        </h3>
        <router-link to="/authors" class="more-link">更多</router-link>
      </div>
      <div class="authors-list">
        <div
          v-for="author in recommendAuthors.slice(0, 5)"
          :key="author.id"
          class="author-item"
          @click="$router.push(`/user/${author.id}`)"
        >
          <UserAvatar :user="author" :size="40" />
          <div class="author-info">
            <h4 class="author-name">{{ author.nickname || author.username }}</h4>
            <p class="author-desc">{{ author.bio || '优秀的技术分享者' }}</p>
            <div class="author-stats">
              <!-- <span>{{ $formatNumber(author.articlesCount || 0) }} 文章</span> -->
              <span>{{ author.articlesCount || 0 }} 文章</span>
              <!-- <span>{{ $formatNumber(author.followersCount || 0) }} 关注者</span> -->
              <span>{{ author.followersCount || 0 }} 关注者</span>
            </div>
          </div>
          <el-button
            v-if="isLogin && author.id !== userInfo.id"
            :type="isFollowing(author.id) ? 'default' : 'primary'"
            size="mini"
            @click.stop="handleFollow(author)"
          >
            {{ isFollowing(author.id) ? '已关注' : '关注' }}
          </el-button>
        </div>
      </div>
      
      <!-- 作者骨架屏 -->
      <div v-if="authorsLoading" class="authors-skeleton">
        <div v-for="i in 5" :key="i" class="author-skeleton">
          <div class="skeleton skeleton--avatar"></div>
          <div class="skeleton-content">
            <div class="skeleton skeleton--text" style="width: 80px;"></div>
            <div class="skeleton skeleton--text" style="width: 120px;"></div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 广告位 -->
    <div class="sidebar-card ad-card" v-if="adContent">
      <div class="ad-content" @click="handleAdClick">
        <img :src="adContent.image" :alt="adContent.title" class="ad-image">
        <div class="ad-text">
          <h4 class="ad-title">{{ adContent.title }}</h4>
          <p class="ad-desc">{{ adContent.description }}</p>
        </div>
        <div class="ad-label">广告</div>
      </div>
    </div>
    
    <!-- 网站统计 -->
    <div class="sidebar-card stats-card">
      <div class="card-header">
        <h3 class="card-title">
          <i class="el-icon-data-line"></i>
          网站统计
        </h3>
      </div>
      <div class="stats-list">
        <div class="stats-item">
          <span class="stats-label">文章总数</span>
          <!-- <span class="stats-value">{{ $formatNumber(siteStats.articlesCount || 0) }}</span> -->
          <span class="stats-value">{{ siteStats.articlesCount || 156 }}</span>
        </div>
        <div class="stats-item">
          <span class="stats-label">注册用户</span>
          <!-- <span class="stats-value">{{ $formatNumber(siteStats.usersCount || 0) }}</span> -->
          <span class="stats-value">{{ siteStats.usersCount || 1234 }}</span>
        </div>
        <div class="stats-item">
          <span class="stats-label">标签数量</span>
          <!-- <span class="stats-value">{{ $formatNumber(siteStats.tagsCount || 0) }}</span> -->
          <span class="stats-value">{{ siteStats.tagsCount || 89 }}</span>
        </div>
        <div class="stats-item">
          <span class="stats-label">今日访问</span>
          <!-- <span class="stats-value">{{ $formatNumber(siteStats.todayViews || 0) }}</span> -->
          <span class="stats-value">{{ siteStats.todayViews || 2567 }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import UserAvatar from '@/components/UserAvatar.vue'
import { TAG_COLORS } from '@/utils/constants'

export default {
  name: 'Sidebar',
  
  components: {
    UserAvatar
  },
  
  data() {
    return {
      tagsLoading: false,
      authorsLoading: false,
      adContent: null,
      siteStats: {}
    }
  },
  
  computed: {
    ...mapGetters({
      isLogin: 'user/isLogin',
      userInfo: 'user/userInfo',
      hotTags: 'article/hotTags',
      recommendAuthors: 'article/recommendAuthors'
    })
  },
  
  created() {
    this.loadSidebarData()
  },
  
  methods: {
    ...mapActions({
      fetchHotTags: 'article/fetchHotTags',
      fetchRecommendAuthors: 'article/fetchRecommendAuthors',
      toggleFollow: 'user/toggleFollow'
    }),
    
    // 加载侧边栏数据
    async loadSidebarData() {
      try {
        // 加载热门标签
        if (this.hotTags.length === 0) {
          this.tagsLoading = true
          await this.fetchHotTags()
          this.tagsLoading = false
        }
        
        // 加载推荐作者
        if (this.recommendAuthors.length === 0) {
          this.authorsLoading = true
          await this.fetchRecommendAuthors()
          this.authorsLoading = false
        }
        
        // 加载网站统计
        await this.loadSiteStats()
        
        // 加载广告内容
        await this.loadAdContent()
      } catch (error) {
        console.error('加载侧边栏数据失败:', error)
      }
    },
    
    // 加载网站统计
    async loadSiteStats() {
      try {
        // TODO: 调用API获取网站统计数据
        this.siteStats = {
          articlesCount: 12543,
          usersCount: 8976,
          tagsCount: 234,
          todayViews: 1567
        }
      } catch (error) {
        console.error('加载网站统计失败:', error)
      }
    },
    
    // 加载广告内容
    async loadAdContent() {
      try {
        // TODO: 调用API获取广告内容
        this.adContent = {
          title: '技术书籍推荐',
          description: '精选优质技术书籍，助力技术成长',
          image: '/images/ad-book.jpg',
          link: 'https://example.com/books'
        }
      } catch (error) {
        console.error('加载广告内容失败:', error)
      }
    },
    
    // 获取标签颜色
    getTagColor(tagId) {
      const colorIndex = tagId % TAG_COLORS.length
      return TAG_COLORS[colorIndex] + '20' // 添加透明度
    },
    
    // 检查是否已关注
    isFollowing(userId) {
      return this.$store.getters['user/isFollowing'](userId)
    },
    
    // 处理关注/取消关注
    async handleFollow(author) {
      if (!this.isLogin) {
        this.$toLogin()
        return
      }
      
      try {
        const isFollowing = await this.toggleFollow(author.id)
        this.$success(isFollowing ? '关注成功' : '取消关注成功')
      } catch (error) {
        this.$error('操作失败，请稍后重试')
      }
    },
    
    // 处理广告点击
    handleAdClick() {
      if (this.adContent && this.adContent.link) {
        window.open(this.adContent.link, '_blank')
        
        // 广告点击统计
        this.trackAdClick()
      }
    },
    
    // 广告点击统计
    trackAdClick() {
      // TODO: 添加广告点击统计
      console.log('广告点击统计:', {
        adId: this.adContent.id,
        title: this.adContent.title,
        timestamp: Date.now()
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.sidebar {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

.sidebar-card {
  background: var(--bg-primary);
  border-radius: var(--border-radius-lg);
  border: 1px solid var(--border-light);
  overflow: hidden;
  transition: box-shadow var(--transition-base);
  
  &:hover {
    box-shadow: var(--shadow-light);
  }
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-lg) var(--spacing-lg) 0;
  
  .card-title {
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
    font-size: var(--font-size-base);
    font-weight: var(--font-weight-semibold);
    color: var(--text-primary);
    margin: 0;
    
    i {
      color: var(--primary-color);
    }
  }
  
  .more-link {
    color: var(--text-tertiary);
    font-size: var(--font-size-sm);
    text-decoration: none;
    
    &:hover {
      color: var(--primary-color);
    }
  }
}

// 用户卡片样式
.user-card {
  padding: var(--spacing-lg);
  
  .user-info {
    display: flex;
    gap: var(--spacing-md);
    margin-bottom: var(--spacing-lg);
  }
  
  .user-details {
    flex: 1;
    min-width: 0;
  }
  
  .user-name {
    font-size: var(--font-size-base);
    font-weight: var(--font-weight-semibold);
    color: var(--text-primary);
    margin: 0 0 var(--spacing-xs) 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  
  .user-bio {
    color: var(--text-tertiary);
    font-size: var(--font-size-sm);
    margin: 0;
    line-height: 1.4;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  
  .user-stats {
    display: flex;
    justify-content: space-around;
    margin-bottom: var(--spacing-lg);
    padding: var(--spacing-md) 0;
    border-top: 1px solid var(--border-light);
    border-bottom: 1px solid var(--border-light);
  }
  
  .stat-item {
    text-align: center;
    
    .stat-value {
      display: block;
      font-size: var(--font-size-lg);
      font-weight: var(--font-weight-semibold);
      color: var(--text-primary);
    }
    
    .stat-label {
      color: var(--text-tertiary);
      font-size: var(--font-size-xs);
    }
  }
}

// 登录卡片样式
.login-card {
  padding: var(--spacing-lg);
  text-align: center;
  
  h4 {
    margin: 0 0 var(--spacing-sm) 0;
    color: var(--text-primary);
  }
  
  p {
    color: var(--text-secondary);
    font-size: var(--font-size-sm);
    line-height: 1.5;
    margin: 0 0 var(--spacing-lg) 0;
  }
  
  .login-actions {
    display: flex;
    gap: var(--spacing-sm);
    justify-content: center;
  }
}

// 标签卡片样式
.tags-card {
  padding-bottom: var(--spacing-lg);
}

.tags-container {
  padding: var(--spacing-lg);
  padding-top: var(--spacing-md);
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-sm);
}

.tag-item {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border-radius: var(--border-radius-full);
  text-decoration: none;
  font-size: var(--font-size-xs);
  color: var(--text-primary);
  transition: all var(--transition-base);
  
  &:hover {
    transform: translateY(-1px);
    box-shadow: var(--shadow-light);
  }
  
  .tag-count {
    font-size: 10px;
    opacity: 0.8;
  }
}

.tags-skeleton {
  padding: var(--spacing-lg);
  padding-top: var(--spacing-md);
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-sm);
  
  .skeleton--tag {
    width: 60px;
    height: 24px;
    border-radius: var(--border-radius-full);
  }
}

// 作者卡片样式
.authors-card {
  padding-bottom: var(--spacing-sm);
}

.authors-list {
  padding: 0 var(--spacing-lg);
  padding-top: var(--spacing-md);
}

.author-item {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-md);
  padding: var(--spacing-md) 0;
  border-bottom: 1px solid var(--border-light);
  cursor: pointer;
  transition: background var(--transition-base);
  
  &:last-child {
    border-bottom: none;
  }
  
  &:hover {
    background: var(--bg-tertiary);
    margin: 0 calc(-1 * var(--spacing-lg));
    padding-left: var(--spacing-lg);
    padding-right: var(--spacing-lg);
    border-radius: var(--border-radius-base);
  }
}

.author-info {
  flex: 1;
  min-width: 0;
  
  .author-name {
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-medium);
    color: var(--text-primary);
    margin: 0 0 4px 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  
  .author-desc {
    color: var(--text-tertiary);
    font-size: var(--font-size-xs);
    margin: 0 0 4px 0;
    line-height: 1.3;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  
  .author-stats {
    display: flex;
    gap: var(--spacing-sm);
    color: var(--text-tertiary);
    font-size: 10px;
    
    span {
      white-space: nowrap;
    }
  }
}

.authors-skeleton {
  padding: 0 var(--spacing-lg);
  padding-top: var(--spacing-md);
}

.author-skeleton {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-md) 0;
  
  .skeleton--avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    flex-shrink: 0;
  }
  
  .skeleton-content {
    flex: 1;
    
    .skeleton--text {
      height: 12px;
      margin-bottom: 6px;
      
      &:last-child {
        margin-bottom: 0;
      }
    }
  }
}

// 广告卡片样式
.ad-card {
  .ad-content {
    position: relative;
    cursor: pointer;
    transition: transform var(--transition-base);
    
    &:hover {
      transform: scale(1.02);
    }
  }
  
  .ad-image {
    width: 100%;
    height: 120px;
    object-fit: cover;
  }
  
  .ad-text {
    padding: var(--spacing-md);
    
    .ad-title {
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-medium);
      color: var(--text-primary);
      margin: 0 0 var(--spacing-xs) 0;
    }
    
    .ad-desc {
      color: var(--text-secondary);
      font-size: var(--font-size-xs);
      margin: 0;
      line-height: 1.4;
    }
  }
  
  .ad-label {
    position: absolute;
    top: var(--spacing-sm);
    right: var(--spacing-sm);
    background: rgba(0, 0, 0, 0.6);
    color: white;
    padding: 2px 6px;
    border-radius: var(--border-radius-sm);
    font-size: 10px;
  }
}

// 统计卡片样式
.stats-card {
  padding-bottom: var(--spacing-lg);
}

.stats-list {
  padding: var(--spacing-lg);
  padding-top: var(--spacing-md);
}

.stats-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-sm) 0;
  
  .stats-label {
    color: var(--text-secondary);
    font-size: var(--font-size-sm);
  }
  
  .stats-value {
    color: var(--primary-color);
    font-weight: var(--font-weight-semibold);
    font-size: var(--font-size-sm);
  }
}
</style>