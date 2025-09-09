<template>
  <div class="favorites-list">
    <div v-if="loading" class="loading-container">
      <ArticleCardSkeleton v-for="i in 5" :key="i" />
    </div>
    
    <div v-else-if="articles.length > 0">
      <ArticleCard
        v-for="article in articles"
        :key="article.id"
        :article="article"
        :show-author="true"
        :compact="true"
        @click="handleArticleClick"
      />
    </div>
    
    <div v-else class="empty-state">
      <i class="el-icon-star-off"></i>
      <p>暂无收藏的文章</p>
    </div>
  </div>
</template>

<script>
import ArticleCard from './ArticleCard.vue'
import ArticleCardSkeleton from './ArticleCardSkeleton.vue'

export default {
  name: 'FavoritesList',
  
  components: {
    ArticleCard,
    ArticleCardSkeleton
  },
  
  props: {
    userId: {
      type: [String, Number],
      required: true
    }
  },
  
  data() {
    return {
      articles: [],
      loading: true
    }
  },
  
  created() {
    this.loadFavorites()
  },
  
  methods: {
    async loadFavorites() {
      try {
        this.loading = true
        // TODO: 调用API获取收藏列表
        this.articles = []
        this.loading = false
      } catch (error) {
        this.loading = false
        this.$error('加载失败')
      }
    },
    
    handleArticleClick(article) {
      this.$router.push(`/post/${article.id}`)
    }
  }
}
</script>

<style lang="scss" scoped>
.favorites-list {
  min-height: 200px;
}

.loading-container {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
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