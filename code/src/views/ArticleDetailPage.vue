<template>
  <div class="article-detail-page">
    <ArticleDetail :id="articleId" />
  </div>
</template>

<script>
import { computed } from 'vue'
import ArticleDetail from '@/components/ArticleDetail.vue'

export default {
  name: 'ArticleDetailPage',
  components: {
    ArticleDetail
  },
  props: {
    id: {
      type: [String, Number],
      required: true
    }
  },
  setup(props) {
    const articleId = computed(() => parseInt(props.id))
    
    return {
      articleId
    }
  }
}
</script>

<style scoped>
.article-detail-page {
  width: 100%;
}
</style>