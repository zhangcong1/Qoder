<template>
  <div class="search-box" :class="{ 'focused': isFocused, 'mobile': isMobile }">
    <div class="search-input-container">
      <i class="el-icon-search search-icon"></i>
      <input
        ref="searchInput"
        v-model="keyword"
        type="text"
        class="search-input"
        :placeholder="placeholder"
        @input="handleInput"
        @focus="handleFocus"
        @blur="handleBlur"
        @keydown.enter="handleSearch"
        @keydown.up="handleArrowUp"
        @keydown.down="handleArrowDown"
        @keydown.esc="handleEscape"
      >
      <i 
        v-show="keyword"
        class="el-icon-circle-close clear-icon"
        @click="clearKeyword"
      ></i>
    </div>
    
    <!-- 搜索建议下拉框 -->
    <transition name="dropdown">
      <div 
        v-show="showSuggestions && (suggestions.length > 0 || hotSearches.length > 0)"
        class="search-suggestions"
      >
        <!-- 搜索建议 -->
        <div v-if="suggestions.length > 0" class="suggestion-section">
          <div class="suggestion-title">搜索建议</div>
          <div
            v-for="(suggestion, index) in suggestions"
            :key="`suggestion-${index}`"
            :class="['suggestion-item', { 'active': activeIndex === index }]"
            @click="selectSuggestion(suggestion)"
            @mouseenter="activeIndex = index"
          >
            <i class="el-icon-search"></i>
            <span v-html="highlightKeyword(suggestion)"></span>
          </div>
        </div>
        
        <!-- 热门搜索 -->
        <div v-if="hotSearches.length > 0 && !keyword" class="suggestion-section">
          <div class="suggestion-title">热门搜索</div>
          <div class="hot-searches">
            <span
              v-for="(hotSearch, index) in hotSearches.slice(0, 8)"
              :key="`hot-${index}`"
              :class="['hot-search-tag', { 'active': activeIndex === suggestions.length + index }]"
              @click="selectSuggestion(hotSearch)"
              @mouseenter="activeIndex = suggestions.length + index"
            >
              {{ hotSearch }}
            </span>
          </div>
        </div>
        
        <!-- 搜索历史 -->
        <div v-if="searchHistory.length > 0 && !keyword" class="suggestion-section">
          <div class="suggestion-title">
            <span>搜索历史</span>
            <i class="el-icon-delete clear-history" @click="clearHistory"></i>
          </div>
          <div
            v-for="(history, index) in searchHistory.slice(0, 5)"
            :key="`history-${index}`"
            :class="['suggestion-item', { 'active': activeIndex === suggestions.length + hotSearches.length + index }]"
            @click="selectSuggestion(history)"
            @mouseenter="activeIndex = suggestions.length + hotSearches.length + index"
          >
            <i class="el-icon-time"></i>
            <span>{{ history }}</span>
            <i 
              class="el-icon-close remove-history"
              @click.stop="removeFromHistory(history)"
            ></i>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import { debounce } from '@/utils'

export default {
  name: 'SearchBox',
  
  props: {
    placeholder: {
      type: String,
      default: '搜索文章、用户、标签...'
    },
    size: {
      type: String,
      default: 'medium' // small, medium, large
    },
    showHot: {
      type: Boolean,
      default: true
    },
    showHistory: {
      type: Boolean,
      default: true
    }
  },
  
  data() {
    return {
      keyword: '',
      isFocused: false,
      showSuggestions: false,
      activeIndex: -1,
      debouncedFetchSuggestions: null
    }
  },
  
  computed: {
    ...mapGetters({
      suggestions: 'search/suggestions',
      hotSearches: 'search/hotSearches',
      searchHistory: 'search/searchHistory',
      isMobile: 'ui/isMobile'
    }),
    
    totalSuggestions() {
      return [
        ...this.suggestions,
        ...(this.keyword ? [] : this.hotSearches),
        ...(this.keyword ? [] : this.searchHistory)
      ]
    }
  },
  
  created() {
    this.debouncedFetchSuggestions = debounce(this.fetchSuggestions, 300)
  },
  
  mounted() {
    // 获取热门搜索
    if (this.showHot) {
      this.fetchHotSearches()
    }
    
    // 点击外部关闭建议框
    document.addEventListener('click', this.handleClickOutside)
  },
  
  beforeDestroy() {
    document.removeEventListener('click', this.handleClickOutside)
  },
  
  methods: {
    ...mapActions({
      fetchSuggestions: 'search/fetchSuggestions',
      fetchHotSearches: 'search/fetchHotSearches',
      clearSearchHistory: 'search/clearSearchHistory',
      removeFromHistory: 'search/removeFromHistory',
      setKeyword: 'search/setKeyword'
    }),
    
    handleInput() {
      this.setKeyword(this.keyword)
      
      if (this.keyword.trim()) {
        this.debouncedFetchSuggestions(this.keyword)
      }
      
      this.activeIndex = -1
    },
    
    handleFocus() {
      this.isFocused = true
      this.showSuggestions = true
    },
    
    handleBlur() {
      this.isFocused = false
      // 延迟关闭，允许点击建议项
      setTimeout(() => {
        this.showSuggestions = false
      }, 200)
    },
    
    handleSearch() {
      if (this.activeIndex >= 0 && this.totalSuggestions[this.activeIndex]) {
        this.selectSuggestion(this.totalSuggestions[this.activeIndex])
      } else if (this.keyword.trim()) {
        this.performSearch(this.keyword.trim())
      }
    },
    
    handleArrowUp() {
      if (this.activeIndex > 0) {
        this.activeIndex--
      } else {
        this.activeIndex = this.totalSuggestions.length - 1
      }
    },
    
    handleArrowDown() {
      if (this.activeIndex < this.totalSuggestions.length - 1) {
        this.activeIndex++
      } else {
        this.activeIndex = 0
      }
    },
    
    handleEscape() {
      this.showSuggestions = false
      this.$refs.searchInput.blur()
    },
    
    handleClickOutside(event) {
      if (!this.$el.contains(event.target)) {
        this.showSuggestions = false
      }
    },
    
    selectSuggestion(suggestion) {
      this.keyword = suggestion
      this.setKeyword(suggestion)
      this.performSearch(suggestion)
      this.showSuggestions = false
    },
    
    performSearch(keyword) {
      this.$router.push({
        path: '/search',
        query: { q: keyword }
      })
      this.$emit('search', keyword)
    },
    
    clearKeyword() {
      this.keyword = ''
      this.setKeyword('')
      this.activeIndex = -1
      this.$refs.searchInput.focus()
    },
    
    clearHistory() {
      this.clearSearchHistory()
    },
    
    highlightKeyword(text) {
      if (!this.keyword) return text
      const regex = new RegExp(`(${this.keyword})`, 'gi')
      return text.replace(regex, '<mark>$1</mark>')
    }
  }
}
</script>

<style lang="scss" scoped>
.search-box {
  position: relative;
  width: 100%;
  
  &.mobile {
    .search-input {
      padding: 10px 40px 10px 36px;
    }
  }
}

.search-input-container {
  position: relative;
  display: flex;
  align-items: center;
}

.search-input {
  width: 100%;
  height: 36px;
  padding: 0 36px 0 32px;
  border: 1px solid var(--border-light);
  border-radius: 18px;
  background: var(--bg-primary);
  color: var(--text-primary);
  font-size: 14px;
  outline: none;
  transition: all 0.2s ease;
  
  &::placeholder {
    color: var(--text-tertiary);
  }
  
  &:focus {
    border-color: var(--primary-color);
    box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2);
  }
  
  .focused & {
    border-radius: 18px 18px 0 0;
    border-bottom-color: transparent;
  }
}

.search-icon {
  position: absolute;
  left: 10px;
  color: var(--text-tertiary);
  font-size: 16px;
  pointer-events: none;
}

.clear-icon {
  position: absolute;
  right: 10px;
  color: var(--text-tertiary);
  font-size: 16px;
  cursor: pointer;
  
  &:hover {
    color: var(--text-secondary);
  }
}

.search-suggestions {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: var(--bg-primary);
  border: 1px solid var(--primary-color);
  border-top: none;
  border-radius: 0 0 8px 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  max-height: 400px;
  overflow-y: auto;
  z-index: 1000;
}

.suggestion-section {
  padding: 8px 0;
  
  &:not(:last-child) {
    border-bottom: 1px solid var(--border-light);
  }
}

.suggestion-title {
  padding: 8px 16px;
  font-size: 12px;
  color: var(--text-tertiary);
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: space-between;
  
  .clear-history {
    cursor: pointer;
    
    &:hover {
      color: var(--primary-color);
    }
  }
}

.suggestion-item {
  padding: 8px 16px;
  display: flex;
  align-items: center;
  cursor: pointer;
  transition: background 0.2s ease;
  
  &:hover,
  &.active {
    background: var(--bg-tertiary);
  }
  
  i {
    margin-right: 8px;
    color: var(--text-tertiary);
    font-size: 14px;
    width: 14px;
  }
  
  span {
    flex: 1;
    font-size: 14px;
    color: var(--text-secondary);
    
    ::v-deep mark {
      background: var(--primary-color);
      color: white;
      padding: 0 2px;
      border-radius: 2px;
    }
  }
  
  .remove-history {
    margin-left: auto;
    margin-right: 0;
    opacity: 0;
    transition: opacity 0.2s ease;
    
    &:hover {
      color: var(--primary-color);
    }
  }
  
  &:hover .remove-history {
    opacity: 1;
  }
}

.hot-searches {
  padding: 0 16px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.hot-search-tag {
  padding: 4px 8px;
  background: var(--bg-tertiary);
  border-radius: 12px;
  font-size: 12px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover,
  &.active {
    background: var(--primary-color);
    color: white;
  }
}

// 下拉动画
.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.2s ease;
}

.dropdown-enter,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>