<template>
  <div class="article-card-skeleton">
    <div class="skeleton skeleton--image"></div>
    <div class="skeleton-content">
      <div class="skeleton skeleton--title"></div>
      <div class="skeleton skeleton--paragraph">
        <div class="skeleton skeleton--text"></div>
        <div class="skeleton skeleton--text"></div>
        <div class="skeleton skeleton--text" style="width: 60%;"></div>
      </div>
      <div class="skeleton-meta">
        <div class="skeleton skeleton--avatar"></div>
        <div class="skeleton skeleton--text" style="width: 100px;"></div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ArticleCardSkeleton'
}
</script>

<style lang="scss" scoped>
.article-card-skeleton {
  background: var(--bg-primary);
  border: 1px solid var(--border-light);
  border-radius: var(--border-radius-lg);
  overflow: hidden;
  
  .skeleton--image {
    height: 180px;
    margin-bottom: 0;
  }
  
  .skeleton-content {
    padding: var(--spacing-lg);
    
    .skeleton--title {
      height: 24px;
      width: 80%;
      margin-bottom: var(--spacing-md);
    }
    
    .skeleton--paragraph {
      margin-bottom: var(--spacing-md);
      
      .skeleton--text {
        height: 16px;
        margin-bottom: var(--spacing-sm);
        
        &:last-child {
          margin-bottom: 0;
        }
      }
    }
    
    .skeleton-meta {
      display: flex;
      align-items: center;
      gap: var(--spacing-sm);
      
      .skeleton--avatar {
        width: 24px;
        height: 24px;
        border-radius: 50%;
        flex-shrink: 0;
      }
    }
  }
}
</style>