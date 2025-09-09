<template>
  <div class="search-page" :class="{ 'mobile': isMobile }">
    <div class="container">
      <!-- 搜索头部 -->
      <div class="search-header">
        <div class="search-input-container">
          <SearchBox />
        </div>
        <div class="search-filters" v-show="!isMobile">
          <el-select v-model="filters.category" placeholder="分类" size="small" clearable>
            <el-option
              v-for="category in categories"
              :key="category.value"
              :label="category.label"
              :value="category.value"
            />
          </el-select>
          <el-select v-model="filters.sortBy" placeholder="排序" size="small">
            <el-option
              v-for="option in sortOptions"
              :key="option.value"
              :label="option.label"
              :value="option.value"
            />
          </el-select>
        </div>
      </div>
      
      <!-- 搜索结果统计 -->
      <div class="search-stats" v-if="keyword">
        <span class="result-count">
          找到 <strong>{{ $formatNumber(total) }}</strong> 个结果
        </span>
        <span class="search-keyword">
          关于 "<strong>{{ keyword }}</strong>"
        </span>
      </div>
      
      <!-- 搜索建议 -->
      <div class="search-suggestions" v-if="!keyword && hotSearches.length > 0">
        <h3>热门搜索</h3>
        <div class="hot-searches">
          <span
            v-for="(search, index) in hotSearches"
            :key="index"
            class="hot-search-tag"
            @click="handleHotSearchClick(search)"
          >
            {{ search }}
          </span>
        </div>
      </div>
      
      <!-- 搜索结果 -->
      <div class="search-results">
        <ArticleList
          source="search"
          :keyword="keyword"
          :show-author="true"
          @article-click="handleArticleClick"
        />
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import SearchBox from '@/components/SearchBox.vue'
import ArticleList from '@/components/ArticleList.vue'
import { ARTICLE_CATEGORIES, ARTICLE_SORT_OPTIONS } from '@/utils/constants'

export default {
  name: 'Search',
  
  components: {
    SearchBox,
    ArticleList
  },
  
  data() {
    return {
      keyword: '',
      filters: {
        category: '',
        sortBy: 'relevance'
      },
      categories: ARTICLE_CATEGORIES,
      sortOptions: ARTICLE_SORT_OPTIONS
    }
  },
  
  computed: {
    ...mapGetters({
      isMobile: 'ui/isMobile',
      hotSearches: 'search/hotSearches',
      total: 'search/total'
    })
  },
  
  watch: {
    '$route.query': {
      handler(newQuery) {
        this.keyword = newQuery.q || ''
        this.updatePageTitle()
      },
      immediate: true
    }
  },
  
  created() {
    this.loadHotSearches()
  },
  
  methods: {
    async loadHotSearches() {
      try {
        await this.$store.dispatch('search/fetchHotSearches')
      } catch (error) {
        console.error('加载热门搜索失败:', error)
      }
    },
    
    updatePageTitle() {
      if (this.keyword) {
        document.title = `搜索 "${this.keyword}" - 技术博客`
      } else {
        document.title = '搜索 - 技术博客'
      }
    },
    
    handleHotSearchClick(search) {
      this.$router.push({ path: '/search', query: { q: search } })
    },
    
    handleArticleClick(article) {
      // 搜索结果点击统计
      console.log('搜索结果点击:', {
        keyword: this.keyword,
        articleId: article.id,
        title: article.title
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.search-page {
  min-height: 100vh;
  background: var(--bg-secondary);
  padding: var(--spacing-lg) 0;
  
  &.mobile {
    padding: var(--spacing-md) 0;
  }
}

.search-header {
  background: var(--bg-primary);
  border-radius: var(--border-radius-lg);
  padding: var(--spacing-xl);
  margin-bottom: var(--spacing-lg);
  box-shadow: var(--shadow-light);
  display: flex;
  gap: var(--spacing-lg);
  align-items: center;
  
  @media (max-width: 768px) {
    flex-direction: column;
    padding: var(--spacing-lg);
  }
}

.search-input-container {
  flex: 1;
  max-width: 600px;
}

.search-filters {
  display: flex;
  gap: var(--spacing-md);
  
  .el-select {
    width: 120px;
  }
}

.search-stats {
  margin-bottom: var(--spacing-lg);
  padding: var(--spacing-md) 0;
  border-bottom: 1px solid var(--border-light);
  color: var(--text-secondary);
  font-size: var(--font-size-sm);
  
  .result-count {
    margin-right: var(--spacing-lg);
  }
  
  strong {
    color: var(--text-primary);
  }
}

.search-suggestions {
  background: var(--bg-primary);
  border-radius: var(--border-radius-lg);
  padding: var(--spacing-xl);
  margin-bottom: var(--spacing-lg);
  box-shadow: var(--shadow-light);
  
  h3 {
    margin: 0 0 var(--spacing-lg) 0;
    color: var(--text-primary);
    font-size: var(--font-size-lg);
  }
}

.hot-searches {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-sm);
}

.hot-search-tag {
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--bg-tertiary);
  border-radius: var(--border-radius-full);
  color: var(--text-secondary);
  font-size: var(--font-size-sm);
  cursor: pointer;
  transition: all var(--transition-base);
  
  &:hover {
    background: var(--primary-color);
    color: white;
  }
}

.search-results {
  background: var(--bg-primary);
  border-radius: var(--border-radius-lg);
  padding: var(--spacing-xl);
  box-shadow: var(--shadow-light);
  
  @media (max-width: 768px) {
    padding: var(--spacing-lg);
  }
}
</style>