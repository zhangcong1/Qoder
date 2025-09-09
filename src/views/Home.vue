<template>
  <div class="home-page">
    <!-- 顶部导航标签 -->
    <div class="nav-tabs" :class="{ 'mobile': isMobile }">
      <div class="container">
        <div class="tabs-container">
          <div class="tabs-scroll">
            <button
              v-for="tab in navTabs"
              :key="tab.value"
              :class="['tab-item', { 'active': activeTab === tab.value }]"
              @click="switchTab(tab.value)"
            >
              {{ tab.label }}
            </button>
          </div>
          
          <!-- 排序选择 -->
          <div class="sort-container" v-show="!isMobile">
            <el-select
              v-model="sortBy"
              size="small"
              class="sort-select"
              @change="handleSortChange"
            >
              <el-option
                v-for="option in sortOptions"
                :key="option.value"
                :label="option.label"
                :value="option.value"
              />
            </el-select>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 主要内容区域 -->
    <div class="main-content">
      <div class="container">
        <div class="content-layout" :class="{ 'mobile': isMobile }">
          <!-- 左侧文章列表 -->
          <div class="content-left">
            <!-- 轮播图（仅首页显示） -->
            <div v-if="activeTab === 'recommend' && !isMobile" class="banner-section">
              <HomeBanner />
            </div>
            
            <!-- 文章列表 -->
            <ArticleList
              :source="getListSource()"
              :category="getCategory()"
              :tag="getTag()"
              :show-author="true"
              @article-click="handleArticleClick"
              @article-like="handleArticleLike"
              @article-collect="handleArticleCollect"
            />
          </div>
          
          <!-- 右侧边栏 -->
          <div class="content-right" v-show="!isMobile">
            <Sidebar />
          </div>
        </div>
      </div>
    </div>
    
    <!-- 移动端排序抽屉 -->
    <el-drawer
      title="排序方式"
      :visible.sync="showMobileSortDrawer"
      direction="btt"
      size="30%"
      v-if="isMobile"
    >
      <div class="mobile-sort-options">
        <div
          v-for="option in sortOptions"
          :key="option.value"
          :class="['sort-option', { 'active': sortBy === option.value }]"
          @click="handleMobileSortSelect(option.value)"
        >
          {{ option.label }}
        </div>
      </div>
    </el-drawer>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import ArticleList from '@/components/ArticleList.vue'
import HomeBanner from '@/components/HomeBanner.vue'
import Sidebar from '@/components/Sidebar.vue'
import { ARTICLE_CATEGORIES, ARTICLE_SORT_OPTIONS } from '@/utils/constants'

export default {
  name: 'Home',
  
  components: {
    ArticleList,
    HomeBanner,
    Sidebar
  },
  
  data() {
    return {
      activeTab: 'recommend',
      sortBy: 'hot',
      showMobileSortDrawer: false,
      navTabs: [
        { value: 'recommend', label: '推荐' },
        ...ARTICLE_CATEGORIES.map(cat => ({
          value: cat.value,
          label: cat.label
        })),
        { value: 'following', label: '关注' }
      ],
      sortOptions: ARTICLE_SORT_OPTIONS
    }
  },
  
  computed: {
    ...mapGetters({
      isMobile: 'ui/isMobile',
      isLogin: 'user/isLogin'
    })
  },
  
  watch: {
    // 监听路由参数变化
    '$route.query': {
      handler(newQuery) {
        if (newQuery.tab && newQuery.tab !== this.activeTab) {
          this.activeTab = newQuery.tab
        }
        if (newQuery.sort && newQuery.sort !== this.sortBy) {
          this.sortBy = newQuery.sort
        }
      },
      immediate: true
    }
  },
  
  created() {
    this.initializePage()
  },
  
  mounted() {
    // 设置页面标题
    this.setPageTitle('首页')
    
    // 直接初始化模拟数据到store，不进行任何接口请求
    this.initMockData()
  },
  
  methods: {
    ...mapActions({
      setPageTitle: 'ui/setPageTitle'
    }),
    
    // 初始化模拟数据
    initMockData() {
      // 直接设置模拟数据到store，不发起任何请求
      this.$store.commit('article/SET_HOT_TAGS', [
        { id: 1, name: 'Vue3', count: 234, color: '#4fc08d' },
        { id: 2, name: 'JavaScript', count: 567, color: '#f7df1e' },
        { id: 3, name: 'TypeScript', count: 189, color: '#3178c6' },
        { id: 4, name: 'React', count: 445, color: '#61dafb' },
        { id: 5, name: 'Node.js', count: 298, color: '#68a063' },
        { id: 6, name: 'Python', count: 356, color: '#3776ab' },
        { id: 7, name: 'Docker', count: 167, color: '#2496ed' },
        { id: 8, name: '前端开发', count: 423, color: '#ff6b6b' }
      ])
      
      this.$store.commit('article/SET_RECOMMEND_AUTHORS', [
        {
          id: 1,
          username: 'vue_master',
          nickname: 'Vue技术专家',
          avatar: '/images/avatar1.jpg',
          bio: '专注Vue.js生态，分享前端开发经验',
          followersCount: 1234,
          articlesCount: 89,
          isFollowing: false
        },
        {
          id: 2,
          username: 'node_expert',
          nickname: 'Node.js架构师',
          avatar: '/images/avatar2.jpg',
          bio: 'Node.js后端架构设计专家',
          followersCount: 987,
          articlesCount: 156,
          isFollowing: true
        },
        {
          id: 3,
          username: 'mobile_dev',
          nickname: '移动开发工程师',
          avatar: '/images/avatar3.jpg',
          bio: 'React Native & Flutter 开发者',
          followersCount: 654,
          articlesCount: 78,
          isFollowing: false
        }
      ])
    },
    
    // 初始化页面
    initializePage() {
      // 从URL参数初始化状态
      const { tab = 'recommend', sort = 'hot' } = this.$route.query
      this.activeTab = tab
      this.sortBy = sort
      
      // 如果是关注标签但用户未登录，切换到推荐
      if (this.activeTab === 'following' && !this.isLogin) {
        this.switchTab('recommend')
      }
    },
    
    // 切换标签
    switchTab(tab) {
      if (tab === 'following' && !this.isLogin) {
        this.$message.warning('请先登录')
        this.$toLogin()
        return
      }
      
      this.activeTab = tab
      this.updateRoute()
      
      // 埋点统计
      this.$emit('tab-change', {
        from: this.$route.query.tab || 'recommend',
        to: tab
      })
    },
    
    // 处理排序变化
    handleSortChange() {
      this.updateRoute()
    },
    
    // 移动端排序选择
    handleMobileSortSelect(value) {
      this.sortBy = value
      this.showMobileSortDrawer = false
      this.updateRoute()
    },
    
    // 更新路由
    updateRoute() {
      const query = {
        tab: this.activeTab,
        sort: this.sortBy
      }
      
      // 只有与默认值不同时才添加到URL
      if (query.tab === 'recommend') delete query.tab
      if (query.sort === 'hot') delete query.sort
      
      if (JSON.stringify(query) !== JSON.stringify(this.$route.query)) {
        this.$router.replace({ query })
      }
    },
    
    // 获取列表数据源类型
    getListSource() {
      if (this.activeTab === 'recommend') return 'home'
      if (this.activeTab === 'following') return 'following'
      return 'category'
    },
    
    // 获取分类
    getCategory() {
      const category = ARTICLE_CATEGORIES.find(cat => cat.value === this.activeTab)
      return category ? category.value : ''
    },
    
    // 获取标签
    getTag() {
      return ''
    },
    
    // 文章点击处理
    handleArticleClick(article) {
      // 统计文章点击
      this.trackArticleClick(article)
    },
    
    // 文章点赞处理
    handleArticleLike(articleId) {
      this.$message.success('操作成功')
    },
    
    // 文章收藏处理
    handleArticleCollect(articleId) {
      this.$message.success('操作成功')
    },
    
    // 统计文章点击
    trackArticleClick(article) {
      // TODO: 添加埋点统计
      console.log('文章点击统计:', {
        articleId: article.id,
        title: article.title,
        category: this.activeTab,
        sort: this.sortBy,
        timestamp: Date.now()
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.home-page {
  min-height: 100vh;
  background: var(--bg-secondary);
}

.nav-tabs {
  background: var(--bg-primary);
  border-bottom: 1px solid var(--border-light);
  position: sticky;
  top: var(--header-height);
  z-index: 100;
  
  &.mobile {
    .tabs-container {
      padding: var(--spacing-sm) 0;
    }
    
    .tab-item {
      padding: var(--spacing-sm) var(--spacing-md);
      font-size: var(--font-size-sm);
    }
  }
}

.tabs-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-md) 0;
  min-height: 48px;
}

.tabs-scroll {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  overflow-x: auto;
  flex: 1;
  
  // 隐藏滚动条
  scrollbar-width: none;
  -ms-overflow-style: none;
  
  &::-webkit-scrollbar {
    display: none;
  }
}

.tab-item {
  flex-shrink: 0;
  padding: var(--spacing-sm) var(--spacing-lg);
  border: none;
  background: transparent;
  color: var(--text-secondary);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  border-radius: var(--border-radius-full);
  cursor: pointer;
  transition: all var(--transition-base);
  white-space: nowrap;
  
  &:hover {
    background: var(--bg-tertiary);
    color: var(--text-primary);
  }
  
  &.active {
    background: var(--primary-color);
    color: white;
    
    &:hover {
      background: var(--primary-hover);
    }
  }
}

.sort-container {
  margin-left: var(--spacing-lg);
  
  .sort-select {
    width: 120px;
  }
}

.main-content {
  padding: var(--spacing-lg) 0;
  
  @media (max-width: 768px) {
    padding: var(--spacing-md) 0;
  }
}

.content-layout {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: var(--spacing-xl);
  align-items: start;
  
  &.mobile {
    grid-template-columns: 1fr;
    gap: 0;
  }
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr 260px;
    gap: var(--spacing-lg);
  }
}

.content-left {
  min-width: 0; // 防止grid子项溢出
}

.content-right {
  position: sticky;
  top: calc(var(--header-height) + 60px);
  max-height: calc(100vh - var(--header-height) - 80px);
  overflow-y: auto;
}

.banner-section {
  margin-bottom: var(--spacing-xl);
  border-radius: var(--border-radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-light);
}

// 移动端排序抽屉
.mobile-sort-options {
  padding: var(--spacing-lg);
}

.sort-option {
  padding: var(--spacing-lg);
  border-bottom: 1px solid var(--border-light);
  cursor: pointer;
  transition: background var(--transition-base);
  
  &:last-child {
    border-bottom: none;
  }
  
  &:hover {
    background: var(--bg-tertiary);
  }
  
  &.active {
    color: var(--primary-color);
    font-weight: var(--font-weight-medium);
    background: var(--primary-light);
  }
}

// 响应式优化
@media (max-width: 768px) {
  .nav-tabs {
    top: var(--header-height);
  }
  
  .tabs-scroll {
    padding: 0 var(--spacing-sm);
  }
  
  .main-content {
    padding: var(--spacing-sm) 0;
  }
}

// 暗色主题适配
:root[data-theme="dark"] {
  .nav-tabs {
    border-bottom-color: var(--border-dark);
  }
  
  .tab-item {
    &:hover {
      background: var(--bg-quaternary);
    }
    
    &.active {
      background: var(--primary-color);
    }
  }
}
</style>