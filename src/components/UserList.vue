<template>
  <div class="user-list">
    <div v-if="loading" class="loading-container">
      <div v-for="i in 5" :key="i" class="user-skeleton">
        <div class="skeleton skeleton--avatar"></div>
        <div class="skeleton-content">
          <div class="skeleton skeleton--text" style="width: 120px;"></div>
          <div class="skeleton skeleton--text" style="width: 200px;"></div>
        </div>
      </div>
    </div>
    
    <div v-else-if="users.length > 0" class="users-grid">
      <div
        v-for="user in users"
        :key="user.id"
        class="user-item"
        @click="$router.push(`/user/${user.id}`)"
      >
        <UserAvatar :user="user" :size="48" />
        <div class="user-info">
          <h4 class="user-name">{{ user.nickname || user.username }}</h4>
          <p class="user-bio">{{ user.bio || '这个人很懒，什么都没留下' }}</p>
          <div class="user-stats">
            <!-- <span>{{ $formatNumber(user.articlesCount || 0) }} 文章</span> -->
            <span>{{ user.articlesCount || 0 }} 文章</span>
            <!-- <span>{{ $formatNumber(user.followersCount || 0) }} 关注者</span> -->
            <span>{{ user.followersCount || 0 }} 关注者</span>
          </div>
        </div>
        <el-button
          v-if="isLogin && user && user.id && userInfo && user.id !== userInfo.id"
          :type="isFollowing(user.id) ? 'default' : 'primary'"
          size="small"
          @click.stop="handleFollow(user)"
        >
          {{ isFollowing(user.id) ? '已关注' : '关注' }}
        </el-button>
      </div>
    </div>
    
    <div v-else class="empty-state">
      <i class="el-icon-user"></i>
      <p>{{ emptyText }}</p>
    </div>
    
    <!-- 加载更多 -->
    <div v-if="hasMore" class="load-more">
      <el-button @click="loadMore" :loading="loadingMore">
        加载更多
      </el-button>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import UserAvatar from './UserAvatar.vue'

export default {
  name: 'UserList',
  
  components: {
    UserAvatar
  },
  
  props: {
    type: {
      type: String,
      required: true,
      validator: value => ['followers', 'following'].includes(value)
    },
    userId: {
      type: [String, Number],
      required: true
    }
  },

  // 添加组件销毁前的清理
  beforeDestroy() {
    // 清理数据引用，避免WeakMap键值问题
    this.users = []
  },
  
  data() {
    return {
      users: [],
      loading: true,
      loadingMore: false,
      hasMore: true,
      currentPage: 1
    }
  },
  
  computed: {
    ...mapGetters({
      isLogin: 'user/isLogin',
      userInfo: 'user/userInfo'
    }),
    
    emptyText() {
      return this.type === 'followers' ? '暂无关注者' : '暂无关注的用户'
    }
  },
  
  created() {
    this.loadUsers()
  },
  
  methods: {
    ...mapActions({
      toggleFollow: 'user/toggleFollow'
    }),
    
    // 加载用户列表
    async loadUsers() {
      try {
        this.loading = true
        // TODO: 调用API获取用户列表
        this.users = [
          {
            id: 1,
            username: 'user1',
            nickname: '前端开发者',
            avatar: '/images/avatar1.jpg',
            bio: '专注React和Vue开发',
            articlesCount: 25,
            followersCount: 180
          },
          {
            id: 2,
            username: 'user2',
            nickname: '后端工程师',
            avatar: '/images/avatar2.jpg',
            bio: 'Node.js和Python爱好者',
            articlesCount: 42,
            followersCount: 320
          }
        ]
        this.loading = false
      } catch (error) {
        this.loading = false
        this.$error('加载失败')
      }
    },
    
    // 加载更多
    async loadMore() {
      if (this.loadingMore || !this.hasMore) return
      
      try {
        this.loadingMore = true
        // TODO: 加载更多用户
        this.loadingMore = false
      } catch (error) {
        this.loadingMore = false
        this.$error('加载失败')
      }
    },
    
    // 检查是否关注
    isFollowing(userId) {
      // 确保userId是有效值
      if (!userId || typeof userId === 'undefined') {
        return false
      }
      return this.$store.getters['user/isFollowing'](userId)
    },
    
    // 处理关注
    async handleFollow(user) {
      // 确保user对象和id都存在
      if (!user || !user.id) {
        this.$error('用户信息无效')
        return
      }
      
      try {
        await this.toggleFollow(user.id)
        this.$success('操作成功')
      } catch (error) {
        console.error('关注操作失败:', error)
        this.$error('操作失败')
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.user-list {
  min-height: 200px;
}

.loading-container {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.user-skeleton {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  
  .skeleton--avatar {
    width: 48px;
    height: 48px;
    border-radius: 50%;
  }
  
  .skeleton-content {
    flex: 1;
    
    .skeleton--text {
      height: 16px;
      margin-bottom: var(--spacing-sm);
      
      &:last-child {
        margin-bottom: 0;
      }
    }
  }
}

.users-grid {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.user-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  border-radius: var(--border-radius-base);
  cursor: pointer;
  transition: background var(--transition-base);
  
  &:hover {
    background: var(--bg-tertiary);
  }
}

.user-info {
  flex: 1;
  min-width: 0;
  
  .user-name {
    font-size: var(--font-size-base);
    font-weight: var(--font-weight-medium);
    color: var(--text-primary);
    margin: 0 0 4px 0;
  }
  
  .user-bio {
    color: var(--text-secondary);
    font-size: var(--font-size-sm);
    margin: 0 0 4px 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  
  .user-stats {
    display: flex;
    gap: var(--spacing-md);
    color: var(--text-tertiary);
    font-size: var(--font-size-xs);
  }
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-2xl);
  color: var(--text-tertiary);
  
  i {
    font-size: 48px;
    margin-bottom: var(--spacing-md);
  }
}

.load-more {
  display: flex;
  justify-content: center;
  padding: var(--spacing-lg) 0;
}
</style>