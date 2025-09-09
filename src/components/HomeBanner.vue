<template>
  <div class="home-banner">
    <el-carousel
      :interval="5000"
      :arrow="arrow"
      indicator-position="outside"
      height="280px"
      @change="handleSlideChange"
    >
      <el-carousel-item
        v-for="(banner, index) in banners"
        :key="banner.id"
      >
        <div
          class="banner-slide"
          :style="{ backgroundImage: `url(${banner.image})` }"
          @click="handleBannerClick(banner)"
        >
          <div class="banner-overlay"></div>
          <div class="banner-content">
            <div class="banner-category" v-if="banner.category">
              {{ banner.category }}
            </div>
            <h2 class="banner-title">{{ banner.title }}</h2>
            <p class="banner-summary">{{ banner.summary }}</p>
            <div class="banner-meta">
              <div class="author-info">
                <UserAvatar :user="banner.author" :size="24" />
                <span class="author-name">{{ banner.author.nickname || banner.author.username }}</span>
              </div>
              <div class="banner-stats">
                <span class="stat-item">
                  <i class="el-icon-view"></i>
                  <!-- {{ $formatNumber(banner.viewCount) }} -->
                  {{ banner.viewCount || 0 }}
                </span>
                <span class="stat-item">
                  <i class="el-icon-heart"></i>
                  <!-- {{ $formatNumber(banner.likeCount) }} -->
                  {{ banner.likeCount || 0 }}
                </span>
                <span class="publish-time">
                  <!-- {{ $timeFromNow(banner.publishTime) }} -->
                  {{ banner.publishTime ? banner.publishTime.split('T')[0] : '2024-01-01' }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </el-carousel-item>
    </el-carousel>
    
    <!-- 骨架屏 -->
    <div v-if="loading" class="banner-skeleton">
      <div class="skeleton skeleton--banner"></div>
    </div>
  </div>
</template>

<script>
import UserAvatar from './UserAvatar.vue'

export default {
  name: 'HomeBanner',
  
  components: {
    UserAvatar
  },
  
  data() {
    return {
      banners: [],
      loading: true,
      currentIndex: 0
    }
  },
  
  computed: {
    arrow() {
      return this.banners.length > 1 ? 'hover' : 'never'
    }
  },
  
  created() {
    this.loadBanners()
  },
  
  methods: {
    // 加载轮播图数据
    async loadBanners() {
      try {
        this.loading = true
        
        // TODO: 调用API获取轮播图数据
        // const banners = await api.getBanners()
        
        // 模拟数据
        this.banners = [
          {
            id: 1,
            title: 'Vue 3.0 响应式原理深度解析',
            summary: '深入了解Vue 3.0 Composition API的设计理念和响应式系统的实现原理，掌握现代前端开发的核心技术。',
            image: '/images/banner1.jpg',
            category: '前端开发',
            author: {
              id: 1,
              username: 'tech_master',
              nickname: '技术大师',
              avatar: '/images/avatar1.jpg'
            },
            viewCount: 12580,
            likeCount: 892,
            publishTime: '2024-01-15T10:30:00Z',
            link: '/post/1'
          },
          {
            id: 2,
            title: 'Node.js 微服务架构实战指南',
            summary: '从零开始构建高性能的Node.js微服务架构，涵盖服务发现、负载均衡、数据一致性等关键技术点。',
            image: '/images/banner2.jpg',
            category: '后端开发',
            author: {
              id: 2,
              username: 'backend_guru',
              nickname: '后端专家',
              avatar: '/images/avatar2.jpg'
            },
            viewCount: 8960,
            likeCount: 654,
            publishTime: '2024-01-14T14:20:00Z',
            link: '/post/2'
          },
          {
            id: 3,
            title: 'React Native 跨平台开发最佳实践',
            summary: '分享React Native在大型项目中的应用经验，包括性能优化、原生模块集成、CI/CD流程搭建等实用技巧。',
            image: '/images/banner3.jpg',
            category: '移动开发',
            author: {
              id: 3,
              username: 'mobile_dev',
              nickname: '移动开发者',
              avatar: '/images/avatar3.jpg'
            },
            viewCount: 6730,
            likeCount: 445,
            publishTime: '2024-01-13T09:15:00Z',
            link: '/post/3'
          }
        ]
        
        this.loading = false
      } catch (error) {
        console.error('加载轮播图失败:', error)
        this.loading = false
      }
    },
    
    // 轮播图切换
    handleSlideChange(index) {
      this.currentIndex = index
      
      // 统计轮播图曝光
      this.trackBannerExposure(this.banners[index])
    },
    
    // 轮播图点击
    handleBannerClick(banner) {
      // 跳转到文章详情
      this.$router.push(banner.link)
      
      // 统计轮播图点击
      this.trackBannerClick(banner)
    },
    
    // 统计轮播图曝光
    trackBannerExposure(banner) {
      // TODO: 添加埋点统计
      console.log('轮播图曝光统计:', {
        bannerId: banner.id,
        title: banner.title,
        position: this.currentIndex,
        timestamp: Date.now()
      })
    },
    
    // 统计轮播图点击
    trackBannerClick(banner) {
      // TODO: 添加埋点统计
      console.log('轮播图点击统计:', {
        bannerId: banner.id,
        title: banner.title,
        position: this.currentIndex,
        timestamp: Date.now()
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.home-banner {
  position: relative;
  border-radius: var(--border-radius-lg);
  overflow: hidden;
  
  ::v-deep .el-carousel {
    border-radius: var(--border-radius-lg);
  }
  
  ::v-deep .el-carousel__container {
    border-radius: var(--border-radius-lg);
  }
  
  ::v-deep .el-carousel__indicators {
    .el-carousel__indicator {
      .el-carousel__button {
        background: rgba(255, 255, 255, 0.4);
        border-radius: 2px;
        width: 20px;
        height: 4px;
        
        &.is-active {
          background: white;
        }
      }
    }
  }
  
  ::v-deep .el-carousel__arrow {
    background: rgba(0, 0, 0, 0.5);
    border: none;
    color: white;
    
    &:hover {
      background: rgba(0, 0, 0, 0.7);
    }
  }
}

.banner-slide {
  position: relative;
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  cursor: pointer;
  display: flex;
  align-items: flex-end;
  transition: transform var(--transition-base);
  
  &:hover {
    transform: scale(1.02);
    
    .banner-overlay {
      background: linear-gradient(
        to top,
        rgba(0, 0, 0, 0.8) 0%,
        rgba(0, 0, 0, 0.4) 50%,
        rgba(0, 0, 0, 0.1) 100%
      );
    }
  }
}

.banner-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    to top,
    rgba(0, 0, 0, 0.7) 0%,
    rgba(0, 0, 0, 0.3) 50%,
    rgba(0, 0, 0, 0.1) 100%
  );
  transition: background var(--transition-base);
}

.banner-content {
  position: relative;
  z-index: 1;
  padding: var(--spacing-xl);
  color: white;
  width: 100%;
  max-width: 600px;
}

.banner-category {
  display: inline-block;
  padding: 4px 12px;
  background: var(--primary-color);
  border-radius: var(--border-radius-full);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-medium);
  margin-bottom: var(--spacing-sm);
}

.banner-title {
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-tight);
  margin: 0 0 var(--spacing-sm) 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  
  @media (max-width: 768px) {
    font-size: var(--font-size-xl);
  }
}

.banner-summary {
  font-size: var(--font-size-sm);
  line-height: var(--line-height-relaxed);
  opacity: 0.9;
  margin: 0 0 var(--spacing-md) 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  
  @media (max-width: 768px) {
    display: none;
  }
}

.banner-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: var(--font-size-sm);
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--spacing-sm);
  }
}

.author-info {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  
  .author-name {
    font-weight: var(--font-weight-medium);
    opacity: 0.9;
  }
}

.banner-stats {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  opacity: 0.8;
  
  .stat-item {
    display: flex;
    align-items: center;
    gap: 4px;
    
    i {
      font-size: 12px;
    }
  }
  
  .publish-time {
    font-size: var(--font-size-xs);
  }
}

// 骨架屏样式
.banner-skeleton {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 2;
  background: var(--bg-primary);
  border-radius: var(--border-radius-lg);
  
  .skeleton--banner {
    width: 100%;
    height: 100%;
    border-radius: var(--border-radius-lg);
  }
}

// 响应式适配
@media (max-width: 768px) {
  .home-banner {
    ::v-deep .el-carousel {
      height: 200px !important;
    }
  }
  
  .banner-content {
    padding: var(--spacing-lg);
  }
  
  .banner-title {
    font-size: var(--font-size-lg);
  }
}

@media (max-width: 480px) {
  .home-banner {
    ::v-deep .el-carousel {
      height: 160px !important;
    }
  }
  
  .banner-content {
    padding: var(--spacing-md);
  }
  
  .banner-category {
    font-size: 10px;
    padding: 2px 8px;
  }
  
  .banner-title {
    font-size: var(--font-size-base);
    -webkit-line-clamp: 1;
  }
  
  .banner-meta {
    font-size: var(--font-size-xs);
  }
}
</style>