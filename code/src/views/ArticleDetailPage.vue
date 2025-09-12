<template>
  <div class="article-detail-page">
    <ArticleDetail :id="articleId" />
  </div>
</template>

<script>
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
  computed: {
    articleId() {
      return parseInt(this.id)
    }
  }
}
</script>

<style scoped>
.article-detail-page {
  width: 100%;
}
</style>