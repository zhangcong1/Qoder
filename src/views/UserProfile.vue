<template>
  <div class="user-profile" :class="{ 'mobile': isMobile }">
    <div class="container">
      <!-- 用户信息头部 -->
      <div class="profile-header">
        <div class="user-basic-info">
          <UserAvatar :user="userProfile" :size="80" />
          <div class="user-details">
            <h1 class="username">{{ userProfile.nickname || userProfile.username }}</h1>
            <p class="user-bio">{{ userProfile.bio || '这个人很懒，什么都没留下' }}</p>
            <div class="user-meta">
              <span class="join-time">{{ $timeFromNow(userProfile.joinTime) }}加入</span>
              <span v-if="userProfile.location" class="location">
                <i class="el-icon-location"></i>
                {{ userProfile.location }}
              </span>
            </div>
          </div>
        </div>
        
        <div class="profile-actions">
          <el-button 
            v-if="isCurrentUser" 
            type="primary" 
            @click="$router.push('/settings')"
          >
            编辑资料
          </el-button>
          <el-button 
            v-else-if="isLogin"
            :type="isFollowing ? 'default' : 'primary'"
            @click="handleFollow"
          >
            {{ isFollowing ? '已关注' : '关注' }}
          </el-button>
          <el-button @click="handleShare">
            <i class="el-icon-share"></i>
            分享
          </el-button>
        </div>
      </div>
      
      <!-- 统计数据 -->
      <div class="profile-stats">
        <div class="stat-item" @click="switchTab('articles')">
          <span class="stat-value">{{ $formatNumber(userProfile.articlesCount || 0) }}</span>
          <span class="stat-label">文章</span>
        </div>
        <div class="stat-item" @click="switchTab('followers')">
          <span class="stat-value">{{ $formatNumber(userProfile.followersCount || 0) }}</span>
          <span class="stat-label">关注者</span>
        </div>
        <div class="stat-item" @click="switchTab('following')">
          <span class="stat-value">{{ $formatNumber(userProfile.followingCount || 0) }}</span>
          <span class="stat-label">关注中</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">{{ $formatNumber(userProfile.totalViews || 0) }}</span>
          <span class="stat-label">总阅读</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">{{ $formatNumber(userProfile.totalLikes || 0) }}</span>
          <span class="stat-label">获赞</span>
        </div>
      </div>
      
      <!-- 内容标签页 -->
      <div class="profile-tabs">
        <div class="tabs-nav">
          <button
            v-for="tab in tabs"
            :key="tab.value"
            :class="['tab-item', { 'active': activeTab === tab.value }]"
            @click="switchTab(tab.value)"
          >
            {{ tab.label }}
            <span class="tab-count" v-if="getTabCount(tab.value)">
              {{ getTabCount(tab.value) }}
            </span>
          </button>
        </div>
        
        <div class="tabs-content">
          <!-- 文章列表 -->
          <div v-show="activeTab === 'articles'" class="tab-panel">
            <ArticleList
              source="user"
              :user-id="userId"
              :show-author="false"
              :compact="true"
            />
          </div>
          
          <!-- 收藏文章 -->
          <div v-show="activeTab === 'favorites'" class="tab-panel">
            <div v-if="!isCurrentUser && !userProfile.showFavorites" class="private-content">
              <div class="private-tip">
                <i class="el-icon-lock"></i>
                <p>该用户的收藏内容不公开</p>
              </div>
            </div>
            <FavoritesList v-else :user-id="userId" />
          </div>
          
          <!-- 关注者列表 -->
          <div v-show="activeTab === 'followers'" class="tab-panel">
            <UserList type="followers" :user-id="userId" />
          </div>
          
          <!-- 关注中列表 -->
          <div v-show="activeTab === 'following'" class="tab-panel">
            <UserList type="following" :user-id="userId" />
          </div>
          
          <!-- 个人动态 -->
          <div v-show="activeTab === 'activities'" class="tab-panel">
            <ActivityList :user-id="userId" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import UserAvatar from '@/components/UserAvatar.vue'
import ArticleList from '@/components/ArticleList.vue'
import FavoritesList from '@/components/FavoritesList.vue'
import UserList from '@/components/UserList.vue'
import ActivityList from '@/components/ActivityList.vue'

export default {
  name: 'UserProfile',
  
  components: {
    UserAvatar,
    ArticleList,
    FavoritesList,
    UserList,
    ActivityList
  },
  
  props: {
    id: {
      type: [String, Number],
      required: true
    }
  },
  
  data() {
    return {
      userProfile: {},
      activeTab: 'articles',
      isFollowing: false,
      tabs: [
        { value: 'articles', label: '文章' },
        { value: 'favorites', label: '收藏' },
        { value: 'followers', label: '关注者' },
        { value: 'following', label: '关注中' },
        { value: 'activities', label: '动态' }
      ]
    }
  },
  
  computed: {
    ...mapGetters({
      isMobile: 'ui/isMobile',
      isLogin: 'user/isLogin',
      currentUser: 'user/userInfo'
    }),
    
    userId() {
      return this.id
    },
    
    isCurrentUser() {
      return this.isLogin && this.currentUser && this.currentUser.id == this.userId
    }
  },
  
  watch: {
    id: {
      handler(newId) {
        if (newId) {
          this.loadUserProfile()
        }
      },
      immediate: true
    }
  },
  
  created() {
    this.initTab()
  },
  
  methods: {
    ...mapActions({
      toggleFollow: 'user/toggleFollow'
    }),
    
    // 初始化标签页
    initTab() {
      const { tab } = this.$route.query
      if (tab && this.tabs.some(t => t.value === tab)) {
        this.activeTab = tab
      }
    },
    
    // 加载用户资料
    async loadUserProfile() {
      try {
        // TODO: 调用API获取用户资料
        this.userProfile = {
          id: this.userId,
          username: 'tech_user',
          nickname: '技术达人',
          avatar: '/images/avatar.jpg',
          bio: '热爱技术，专注前端开发5年',
          location: '上海',
          joinTime: '2020-01-15T10:30:00Z',
          articlesCount: 128,
          followersCount: 1520,
          followingCount: 89,
          totalViews: 156780,
          totalLikes: 8940,
          showFavorites: true
        }
        
        // 检查关注状态
        if (this.isLogin && !this.isCurrentUser) {
          this.isFollowing = this.$store.getters['user/isFollowing'](this.userId)
        }
        
        // 设置页面标题
        document.title = `${this.userProfile.nickname || this.userProfile.username} - 用户主页`
      } catch (error) {
        console.error('加载用户资料失败:', error)
        this.$error('用户不存在或加载失败')
        this.$router.push('/')
      }
    },
    
    // 切换标签页
    switchTab(tab) {
      this.activeTab = tab
      
      // 更新URL
      this.$router.replace({
        query: { ...this.$route.query, tab }
      })
    },
    
    // 获取标签页数量
    getTabCount(tab) {
      switch (tab) {
        case 'articles':
          return this.userProfile.articlesCount
        case 'followers':
          return this.userProfile.followersCount
        case 'following':
          return this.userProfile.followingCount
        default:
          return null
      }
    },
    
    // 处理关注
    async handleFollow() {
      if (!this.isLogin) {
        this.$toLogin()
        return
      }
      
      try {
        this.isFollowing = await this.toggleFollow(this.userId)
        this.$success(this.isFollowing ? '关注成功' : '取消关注成功')
        
        // 更新关注者数量
        if (this.isFollowing) {
          this.userProfile.followersCount++
        } else {
          this.userProfile.followersCount--
        }
      } catch (error) {
        this.$error('操作失败，请稍后重试')
      }
    },
    
    // 分享用户主页
    handleShare() {
      const url = window.location.href
      if (navigator.share) {
        navigator.share({
          title: `${this.userProfile.nickname || this.userProfile.username}的主页`,
          url
        })
      } else {
        this.$copyToClipboard(url)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.user-profile {
  min-height: 100vh;
  background: var(--bg-secondary);
  padding: var(--spacing-lg) 0;
  
  &.mobile {
    padding: var(--spacing-md) 0;
  }
}

.profile-header {
  background: var(--bg-primary);
  border-radius: var(--border-radius-lg);
  padding: var(--spacing-2xl);
  margin-bottom: var(--spacing-lg);
  box-shadow: var(--shadow-light);
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--spacing-lg);
  
  @media (max-width: 768px) {
    flex-direction: column;
    padding: var(--spacing-lg);
    text-align: center;
  }
}

.user-basic-info {
  display: flex;
  gap: var(--spacing-lg);
  align-items: flex-start;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
}

.user-details {
  flex: 1;
  
  .username {
    font-size: var(--font-size-2xl);
    font-weight: var(--font-weight-bold);
    color: var(--text-primary);
    margin: 0 0 var(--spacing-sm) 0;
  }
  
  .user-bio {
    color: var(--text-secondary);
    font-size: var(--font-size-base);
    line-height: var(--line-height-relaxed);
    margin: 0 0 var(--spacing-md) 0;
  }
  
  .user-meta {
    display: flex;
    align-items: center;
    gap: var(--spacing-lg);
    color: var(--text-tertiary);
    font-size: var(--font-size-sm);
    
    @media (max-width: 768px) {
      justify-content: center;
      flex-wrap: wrap;
      gap: var(--spacing-md);
    }
    
    .location {
      display: flex;
      align-items: center;
      gap: 4px;
    }
  }
}

.profile-actions {
  display: flex;
  gap: var(--spacing-md);
  
  @media (max-width: 768px) {
    width: 100%;
    justify-content: center;
  }
}

.profile-stats {
  background: var(--bg-primary);
  border-radius: var(--border-radius-lg);
  padding: var(--spacing-xl);
  margin-bottom: var(--spacing-lg);
  box-shadow: var(--shadow-light);
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: var(--spacing-lg);
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
    gap: var(--spacing-md);
    padding: var(--spacing-lg);
  }
  
  @media (max-width: 480px) {
    grid-template-columns: repeat(2, 1fr);
  }
}

.stat-item {
  text-align: center;
  cursor: pointer;
  padding: var(--spacing-md);
  border-radius: var(--border-radius-base);
  transition: background var(--transition-base);
  
  &:hover {
    background: var(--bg-tertiary);
  }
  
  .stat-value {
    display: block;
    font-size: var(--font-size-xl);
    font-weight: var(--font-weight-bold);
    color: var(--primary-color);
    margin-bottom: var(--spacing-xs);
  }
  
  .stat-label {
    color: var(--text-tertiary);
    font-size: var(--font-size-sm);
  }
}

.profile-tabs {
  background: var(--bg-primary);
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow-light);
  overflow: hidden;
}

.tabs-nav {
  display: flex;
  border-bottom: 1px solid var(--border-light);
  
  @media (max-width: 768px) {
    overflow-x: auto;
    scrollbar-width: none;
    -ms-overflow-style: none;
    
    &::-webkit-scrollbar {
      display: none;
    }
  }
}

.tab-item {
  flex: 1;
  padding: var(--spacing-lg) var(--spacing-xl);
  border: none;
  background: transparent;
  color: var(--text-secondary);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
  transition: all var(--transition-base);
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-sm);
  white-space: nowrap;
  
  @media (max-width: 768px) {
    padding: var(--spacing-md) var(--spacing-lg);
    font-size: var(--font-size-sm);
  }
  
  &:hover {
    background: var(--bg-tertiary);
    color: var(--text-primary);
  }
  
  &.active {
    color: var(--primary-color);
    
    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 2px;
      background: var(--primary-color);
    }
  }
  
  .tab-count {
    font-size: var(--font-size-xs);
    color: var(--text-tertiary);
    background: var(--bg-tertiary);
    padding: 2px 6px;
    border-radius: var(--border-radius-full);
  }
}

.tabs-content {
  min-height: 400px;
}

.tab-panel {
  padding: var(--spacing-xl);
  
  @media (max-width: 768px) {
    padding: var(--spacing-lg);
  }
}

.private-content {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 300px;
  
  .private-tip {
    text-align: center;
    color: var(--text-tertiary);
    
    i {
      font-size: 48px;
      margin-bottom: var(--spacing-md);
      display: block;
    }
    
    p {
      margin: 0;
      font-size: var(--font-size-base);
    }
  }
}
</style>