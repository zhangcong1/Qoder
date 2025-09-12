<template>
  <aside class="sidebar" :class="{ 'sidebar-open': sidebarOpen }">
    <div class="sidebar-content">
      <!-- 分类列表 -->
      <section class="sidebar-section">
        <h3 class="section-title">技术分类</h3>
        <ul class="category-list">
          <li v-for="category in categories" :key="category.id" class="category-item">
            <router-link 
              :to="`/category/${category.slug}`" 
              class="category-link"
              :class="{ 'active': selectedCategory && selectedCategory.id === category.id }"
            >
              <span class="category-icon">{{ category.icon }}</span>
              <span class="category-name">{{ category.name }}</span>
              <span class="category-count">{{ category.articleCount }}</span>
            </router-link>
          </li>
        </ul>
      </section>

      <!-- 热门标签 -->
      <section class="sidebar-section">
        <h3 class="section-title">热门标签</h3>
        <div class="tag-cloud">
          <router-link
            v-for="tag in popularTags"
            :key="tag"
            :to="`/tag/${tag}`"
            class="tag-link"
          >
            {{ tag }}
          </router-link>
        </div>
      </section>

      <!-- 热门文章 -->
      <section class="sidebar-section">
        <h3 class="section-title">热门文章</h3>
        <div v-if="loading" class="loading">
          <div class="loading-spinner"></div>
          <span>加载中...</span>
        </div>
        <ul v-else class="hot-articles-list">
          <li v-for="article in popularArticles" :key="article.id" class="hot-article-item">
            <router-link :to="`/article/${article.id}`" class="hot-article-link">
              <div class="article-content">
                <h4 class="article-title">{{ article.title }}</h4>
                <div class="article-meta">
                  <span class="author">{{ article.author.name }}</span>
                  <span class="separator">·</span>
                  <span class="views">{{ formatNumber(article.viewCount) }} 阅读</span>
                </div>
              </div>
              <div v-if="article.cover" class="article-cover">
                <img :src="article.cover" :alt="article.title" />
              </div>
            </router-link>
          </li>
        </ul>
      </section>

      <!-- 统计信息 -->
      <section class="sidebar-section">
        <h3 class="section-title">网站统计</h3>
        <div class="stats-grid">
          <div class="stat-item">
            <div class="stat-number">{{ totalArticles }}</div>
            <div class="stat-label">文章总数</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">{{ totalCategories }}</div>
            <div class="stat-label">分类数量</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">{{ totalTags }}</div>
            <div class="stat-label">标签数量</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">{{ totalViews }}</div>
            <div class="stat-label">总阅读量</div>
          </div>
        </div>
      </section>

      <!-- 友情链接 -->
      <section class="sidebar-section">
        <h3 class="section-title">友情链接</h3>
        <ul class="friend-links">
          <li v-for="link in friendLinks" :key="link.name" class="friend-link-item">
            <a :href="link.url" target="_blank" class="friend-link" rel="noopener noreferrer">
              {{ link.name }}
            </a>
          </li>
        </ul>
      </section>
    </div>

    <!-- 返回顶部按钮 -->
    <button 
      v-show="showBackToTop" 
      class="back-to-top" 
      @click="scrollToTop"
      title="返回顶部"
    >
      ↑
    </button>
  </aside>
</template>

<script>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useStore } from 'vuex'

export default {
  name: 'BlogSidebar',
  setup() {
    const store = useStore()
    
    // 使用Composition API管理滚动相关状态
    const showBackToTop = ref(false)
    
    // 计算属性
    const categories = computed(() => store.state.category.categories)
    const selectedCategory = computed(() => store.state.category.selectedCategory)
    const popularArticles = computed(() => store.state.article.popularArticles)
    const loading = computed(() => store.state.article.loading)
    const sidebarOpen = computed(() => store.state.ui.sidebarOpen)
    const popularTags = computed(() => store.getters['category/popularTags'])
    
    // 滚动处理方法
    const handleScroll = () => {
      showBackToTop.value = window.scrollY > 500
    }
    
    const scrollToTop = () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    }
    
    // 生命周期
    onMounted(async () => {
      window.addEventListener('scroll', handleScroll)
      
      try {
        // 并行加载数据
        await Promise.all([
          store.dispatch('category/fetchCategories'),
          store.dispatch('category/fetchTags'),
          store.dispatch('article/fetchPopularArticles', 6)
        ])
      } catch (error) {
        console.error('加载侧边栏数据失败:', error)
      }
    })
    
    onUnmounted(() => {
      window.removeEventListener('scroll', handleScroll)
    })
    
    return {
      showBackToTop,
      categories,
      selectedCategory,
      popularArticles,
      loading,
      sidebarOpen,
      popularTags,
      scrollToTop
    }
  },
  // 保留部分Options API用于简单的静态数据和工具方法
  data() {
    return {
      friendLinks: [
        { name: 'Vue.js', url: 'https://vuejs.org' },
        { name: 'React', url: 'https://reactjs.org' },
        { name: 'MDN Web Docs', url: 'https://developer.mozilla.org' },
        { name: 'GitHub', url: 'https://github.com' },
        { name: 'Stack Overflow', url: 'https://stackoverflow.com' }
      ]
    }
  },
  computed: {
    totalArticles() {
      return this.categories.reduce((total, category) => total + category.articleCount, 0)
    },

    totalCategories() {
      return this.categories.length
    },

    totalTags() {
      return this.popularTags.length
    },

    totalViews() {
      return this.formatNumber(
        this.popularArticles.reduce((total, article) => total + article.viewCount, 0)
      )
    }
  },
  methods: {
    formatNumber(num) {
      if (num >= 10000) {
        return (num / 10000).toFixed(1) + 'w'
      } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'k'
      }
      return num.toString()
    }
  }
}
</script>

<style scoped>
.sidebar {
  width: 280px;
  background: #fff;
  border-right: 1px solid #e4e6ea;
  height: calc(100vh - 60px);
  position: sticky;
  top: 60px;
  overflow-y: auto;
  transition: transform 0.3s;
}

.sidebar-content {
  padding: 24px 0;
}

/* 侧边栏区块 */
.sidebar-section {
  margin-bottom: 32px;
  padding: 0 24px;
}

.sidebar-section:last-child {
  margin-bottom: 0;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #2e3135;
  margin: 0 0 16px 0;
  padding-bottom: 8px;
  border-bottom: 2px solid #1e80ff;
  position: relative;
}

.section-title::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 0;
  width: 30px;
  height: 2px;
  background: #1e80ff;
}

/* 分类列表 */
.category-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.category-item {
  margin-bottom: 4px;
}

.category-link {
  display: flex;
  align-items: center;
  padding: 10px 12px;
  color: #2e3135;
  text-decoration: none;
  border-radius: 6px;
  transition: all 0.2s;
  position: relative;
}

.category-link:hover,
.category-link.active {
  background: #f0f9ff;
  color: #1e80ff;
}

.category-link.active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 3px;
  height: 20px;
  background: #1e80ff;
  border-radius: 0 2px 2px 0;
}

.category-icon {
  margin-right: 8px;
  font-size: 16px;
}

.category-name {
  flex: 1;
  font-weight: 500;
}

.category-count {
  font-size: 12px;
  color: #8a919f;
  background: #f4f5f5;
  padding: 2px 6px;
  border-radius: 10px;
  min-width: 20px;
  text-align: center;
}

.category-link:hover .category-count,
.category-link.active .category-count {
  background: #1e80ff;
  color: #fff;
}

/* 标签云 */
.tag-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag-link {
  display: inline-block;
  padding: 4px 12px;
  background: #f4f5f5;
  color: #2e3135;
  text-decoration: none;
  border-radius: 16px;
  font-size: 13px;
  transition: all 0.2s;
}

.tag-link:hover {
  background: #1e80ff;
  color: #fff;
  transform: translateY(-1px);
}

/* 热门文章 */
.loading {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  color: #8a919f;
}

.loading-spinner {
  width: 16px;
  height: 16px;
  border: 2px solid #e4e6ea;
  border-top: 2px solid #1e80ff;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-right: 8px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.hot-articles-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.hot-article-item {
  margin-bottom: 16px;
}

.hot-article-item:last-child {
  margin-bottom: 0;
}

.hot-article-link {
  display: flex;
  text-decoration: none;
  color: #2e3135;
  transition: transform 0.2s;
}

.hot-article-link:hover {
  transform: translateY(-1px);
}

.article-content {
  flex: 1;
  margin-right: 12px;
}

.article-title {
  font-size: 14px;
  font-weight: 500;
  line-height: 1.4;
  margin: 0 0 6px 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  color: #2e3135;
}

.hot-article-link:hover .article-title {
  color: #1e80ff;
}

.article-meta {
  font-size: 12px;
  color: #8a919f;
  display: flex;
  align-items: center;
}

.separator {
  margin: 0 6px;
}

.article-cover {
  width: 60px;
  height: 45px;
  border-radius: 4px;
  overflow: hidden;
  flex-shrink: 0;
}

.article-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 统计信息 */
.stats-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.stat-item {
  text-align: center;
  padding: 16px 8px;
  background: #f8f9fa;
  border-radius: 8px;
  transition: all 0.2s;
}

.stat-item:hover {
  background: #f0f9ff;
  transform: translateY(-2px);
}

.stat-number {
  font-size: 24px;
  font-weight: 700;
  color: #1e80ff;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 12px;
  color: #8a919f;
}

/* 友情链接 */
.friend-links {
  list-style: none;
  margin: 0;
  padding: 0;
}

.friend-link-item {
  margin-bottom: 8px;
}

.friend-link {
  display: block;
  padding: 8px 12px;
  color: #2e3135;
  text-decoration: none;
  border-radius: 4px;
  transition: all 0.2s;
  font-size: 14px;
}

.friend-link:hover {
  background: #f0f9ff;
  color: #1e80ff;
  transform: translateX(4px);
}

/* 返回顶部 */
.back-to-top {
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 50px;
  height: 50px;
  background: #1e80ff;
  color: #fff;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(30, 128, 255, 0.3);
  z-index: 1000;
  transition: all 0.3s;
  font-size: 18px;
  font-weight: bold;
}

.back-to-top:hover {
  background: #0066cc;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(30, 128, 255, 0.4);
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .sidebar {
    transform: translateX(-100%);
    position: fixed;
    left: 0;
    top: 60px;
    z-index: 999;
    width: 280px;
  }

  .sidebar-open {
    transform: translateX(0);
  }
}

@media (max-width: 768px) {
  .sidebar {
    width: 260px;
  }

  .sidebar-content {
    padding: 16px 0;
  }

  .sidebar-section {
    padding: 0 16px;
    margin-bottom: 24px;
  }

  .stats-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .back-to-top {
    bottom: 20px;
    right: 20px;
    width: 45px;
    height: 45px;
    font-size: 16px;
  }
}

/* 深色模式 */
.dark .sidebar {
  background: #1a1a1a;
  border-right-color: #333;
}

.dark .section-title {
  color: #e0e0e0;
}

.dark .category-link {
  color: #e0e0e0;
}

.dark .category-link:hover,
.dark .category-link.active {
  background: rgba(30, 128, 255, 0.1);
  color: #1e80ff;
}

.dark .category-count {
  background: #333;
  color: #8a919f;
}

.dark .tag-link {
  background: #333;
  color: #e0e0e0;
}

.dark .tag-link:hover {
  background: #1e80ff;
  color: #fff;
}

.dark .article-title {
  color: #e0e0e0;
}

.dark .hot-article-link:hover .article-title {
  color: #1e80ff;
}

.dark .stat-item {
  background: #2a2a2a;
}

.dark .stat-item:hover {
  background: rgba(30, 128, 255, 0.1);
}

.dark .friend-link {
  color: #e0e0e0;
}

.dark .friend-link:hover {
  background: rgba(30, 128, 255, 0.1);
  color: #1e80ff;
}
</style>