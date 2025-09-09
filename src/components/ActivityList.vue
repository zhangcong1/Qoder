<template>
  <div class="activity-list">
    <div v-if="loading" class="loading-container">
      <div v-for="i in 5" :key="i" class="activity-skeleton">
        <div class="skeleton skeleton--avatar"></div>
        <div class="skeleton-content">
          <div class="skeleton skeleton--text"></div>
          <div class="skeleton skeleton--text" style="width: 60%;"></div>
        </div>
      </div>
    </div>
    
    <div v-else-if="activities.length > 0" class="activities">
      <div
        v-for="activity in activities"
        :key="activity.id"
        class="activity-item"
      >
        <div class="activity-icon">
          <i :class="getActivityIcon(activity.type)"></i>
        </div>
        <div class="activity-content">
          <div class="activity-text">{{ activity.text }}</div>
          <!-- <div class="activity-time">{{ $timeFromNow(activity.time) }}</div> -->
          <div class="activity-time">{{ activity.time ? activity.time.split('T')[0] : '2024-01-01' }}</div>
        </div>
      </div>
    </div>
    
    <div v-else class="empty-state">
      <i class="el-icon-time"></i>
      <p>暂无动态</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ActivityList',
  
  props: {
    userId: {
      type: [String, Number],
      required: true
    }
  },
  
  data() {
    return {
      activities: [],
      loading: true
    }
  },
  
  created() {
    this.loadActivities()
  },
  
  methods: {
    async loadActivities() {
      try {
        this.loading = true
        // TODO: 调用API获取动态列表
        this.activities = []
        this.loading = false
      } catch (error) {
        this.loading = false
        this.$error('加载失败')
      }
    },
    
    getActivityIcon(type) {
      const icons = {
        publish: 'el-icon-edit',
        like: 'el-icon-heart',
        comment: 'el-icon-chat-dot-round',
        follow: 'el-icon-user'
      }
      return icons[type] || 'el-icon-info'
    }
  }
}
</script>

<style lang="scss" scoped>
.activity-list {
  min-height: 200px;
}

.loading-container {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.activity-skeleton {
  display: flex;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  
  .skeleton--avatar {
    width: 32px;
    height: 32px;
    border-radius: 50%;
  }
}

.activities {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.activity-item {
  display: flex;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  border-radius: var(--border-radius-base);
  
  &:hover {
    background: var(--bg-tertiary);
  }
}

.activity-icon {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--primary-light);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  
  i {
    color: var(--primary-color);
    font-size: 14px;
  }
}

.activity-content {
  flex: 1;
  
  .activity-text {
    color: var(--text-primary);
    margin-bottom: 4px;
  }
  
  .activity-time {
    color: var(--text-tertiary);
    font-size: var(--font-size-sm);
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
</style>