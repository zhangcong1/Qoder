<template>
  <div class="comment-list">
    <!-- 评论区标题和统计 -->
    <div class="comments-header">
      <div class="header-left">
        <h3 class="comments-title">
          评论 <span class="comment-count">({{ totalComments }})</span>
        </h3>
        <p class="comments-subtitle">{{ commentsSubtitle }}</p>
      </div>
      
      <!-- 排序选项 -->
      <div class="sort-options">
        <button
          v-for="option in sortOptions"
          :key="option.value"
          class="sort-btn"
          :class="{ 'active': currentSort === option.value }"
          @click="handleSortChange(option.value)"
        >
          {{ option.label }}
        </button>
      </div>
    </div>

    <!-- 评论发布表单 -->
    <div class="comment-form-section">
      <CommentForm
        :article-id="articleId"
        title="发表评论"
        placeholder="写下你的想法..."
        submit-text="发布评论"
        @submit="handleCommentSubmit"
        @success="handleCommentSuccess"
        @error="handleCommentError"
      />
    </div>

    <!-- 评论列表内容 -->
    <div class="comments-content">
      <!-- 加载状态 -->
      <div v-if="loading && comments.length === 0" class="loading-container">
        <div class="loading-spinner"></div>
        <p class="loading-text">正在加载评论...</p>
      </div>

      <!-- 空状态 -->
      <div v-else-if="!loading && comments.length === 0" class="empty-state">
        <div class="empty-icon">💬</div>
        <h4 class="empty-title">暂无评论</h4>
        <p class="empty-description">
          来发表第一条评论吧！分享你的想法和见解。
        </p>
      </div>

      <!-- 评论列表 -->
      <div v-else class="comments-list">
        <CommentItem
          v-for="comment in comments"
          :key="comment.id"
          :comment="comment"
          :current-user-id="currentUserId"
          @like="handleCommentLike"
          @reply="handleCommentReply"
          @delete="handleCommentDelete"
        />

        <!-- 加载更多按钮 -->
        <div v-if="hasMore" class="load-more-container">
          <button
            class="load-more-btn"
            :disabled="loadingMore"
            @click="handleLoadMore"
          >
            <span v-if="loadingMore" class="loading-icon">⏳</span>
            <span>{{ loadingMore ? '加载中...' : '加载更多评论' }}</span>
          </button>
        </div>

        <!-- 到底了提示 -->
        <div v-if="!hasMore && comments.length > 0" class="end-message">
          <span class="end-icon">🎉</span>
          <span class="end-text">已经到底了，没有更多评论了</span>
        </div>
      </div>
    </div>

    <!-- 消息提示 -->
    <div v-if="message" class="message-toast" :class="messageType">
      <span class="message-icon">
        {{ messageType === 'success' ? '✅' : '❌' }}
      </span>
      <span class="message-text">{{ message }}</span>
    </div>
  </div>
</template>

<script>
import { mapState, mapGetters, mapActions } from 'vuex'
import CommentForm from './CommentForm.vue'
import CommentItem from './CommentItem.vue'

export default {
  name: 'CommentList',
  components: {
    CommentForm,
    CommentItem
  },
  props: {
    articleId: {
      type: Number,
      required: true
    },
    autoLoad: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      loadingMore: false,
      message: '',
      messageType: 'success',
      messageTimer: null,
      sortOptions: [
        { label: '最新发布', value: 'latest' },
        { label: '最多点赞', value: 'popular' }
      ]
    }
  },
  computed: {
    ...mapState('comment', ['comments', 'loading', 'pagination', 'currentSort']),
    ...mapState('user', ['userInfo']),
    ...mapGetters('comment', ['commentCount', 'hasMoreComments']),
    
    totalComments() {
      return this.pagination.total || 0
    },
    
    commentsSubtitle() {
      if (this.totalComments === 0) {
        return '还没有评论，来发表第一条吧！'
      } else if (this.totalComments === 1) {
        return '有 1 条评论'
      } else {
        return `共有 ${this.totalComments} 条评论`
      }
    },
    
    hasMore() {
      return this.hasMoreComments
    },
    
    currentUserId() {
      return this.userInfo?.id || null
    }
  },
  async created() {
    console.log('CommentList created with articleId:', this.articleId)
    if (this.autoLoad && this.articleId) {
      try {
        await this.loadComments()
        console.log('Comments loaded successfully')
      } catch (error) {
        console.error('Failed to load comments in created:', error)
      }
    }
  },
  methods: {
    ...mapActions('comment', [
      'fetchComments',
      'likeComment',
      'deleteComment',
      'loadMoreComments',
      'sortComments'
    ]),
    
    async loadComments(params = {}) {
      try {
        await this.fetchComments({
          articleId: this.articleId,
          params: {
            page: 1,
            limit: 10,
            sort: this.currentSort,
            ...params
          }
        })
      } catch (error) {
        console.error('加载评论失败:', error)
        this.showMessage('加载评论失败，请稍后重试', 'error')
      }
    },
    
    async handleSortChange(sortValue) {
      if (sortValue === this.currentSort) return
      
      try {
        await this.sortComments({
          articleId: this.articleId,
          sort: sortValue
        })
      } catch (error) {
        console.error('排序评论失败:', error)
        this.showMessage('排序失败，请稍后重试', 'error')
      }
    },
    
    async handleLoadMore() {
      if (this.loadingMore || !this.hasMore) return
      
      this.loadingMore = true
      try {
        await this.loadMoreComments(this.articleId)
      } catch (error) {
        console.error('加载更多评论失败:', error)
        this.showMessage('加载更多失败，请稍后重试', 'error')
      } finally {
        this.loadingMore = false
      }
    },
    
    handleCommentSubmit(newComment) {
      // 评论提交成功，会自动通过store更新列表
      console.log('新评论已添加:', newComment)
    },
    
    handleCommentSuccess(message) {
      this.showMessage(message, 'success')
    },
    
    handleCommentError(message) {
      this.showMessage(message, 'error')
    },
    
    async handleCommentLike(commentId) {
      try {
        await this.likeComment(commentId)
      } catch (error) {
        console.error('点赞评论失败:', error)
        this.showMessage('点赞失败，请稍后重试', 'error')
      }
    },
    
    handleCommentReply(replyData) {
      // 回复会通过CommentItem组件的CommentForm处理
      console.log('回复评论:', replyData)
    },
    
    async handleCommentDelete(commentId) {
      try {
        await this.deleteComment(commentId)
        this.showMessage('评论已删除', 'success')
      } catch (error) {
        console.error('删除评论失败:', error)
        this.showMessage('删除失败，请稍后重试', 'error')
      }
    },
    
    showMessage(text, type = 'success') {
      this.message = text
      this.messageType = type
      
      // 清除之前的定时器
      if (this.messageTimer) {
        clearTimeout(this.messageTimer)
      }
      
      // 3秒后自动隐藏消息
      this.messageTimer = setTimeout(() => {
        this.message = ''
      }, 3000)
    },
    
    // 刷新评论列表
    async refreshComments() {
      await this.loadComments()
    }
  },
  beforeDestroy() {
    if (this.messageTimer) {
      clearTimeout(this.messageTimer)
    }
  }
}
</script>

<style scoped>
.comment-list {
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
}

/* 评论区标题 */
.comments-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 2px solid #f4f5f5;
}

.header-left {
  flex: 1;
}

.comments-title {
  font-size: 24px;
  font-weight: 700;
  color: #2e3135;
  margin: 0 0 8px 0;
}

.comment-count {
  color: #1e80ff;
}

.comments-subtitle {
  font-size: 14px;
  color: #8a919f;
  margin: 0;
}

.sort-options {
  display: flex;
  gap: 8px;
}

.sort-btn {
  background: #fff;
  border: 1px solid #e4e6ed;
  border-radius: 20px;
  padding: 6px 16px;
  font-size: 14px;
  color: #515767;
  cursor: pointer;
  transition: all 0.2s ease;
}

.sort-btn:hover {
  border-color: #1e80ff;
  color: #1e80ff;
}

.sort-btn.active {
  background: #1e80ff;
  border-color: #1e80ff;
  color: white;
}

/* 评论表单区域 */
.comment-form-section {
  margin-bottom: 32px;
}

/* 评论内容区域 */
.comments-content {
  width: 100%;
}

/* 加载状态 */
.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
}

.loading-spinner {
  width: 32px;
  height: 32px;
  border: 3px solid #f3f3f3;
  border-top: 3px solid #1e80ff;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 16px;
}

.loading-text {
  color: #8a919f;
  font-size: 16px;
  margin: 0;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* 空状态 */
.empty-state {
  text-align: center;
  padding: 60px 20px;
}

.empty-icon {
  font-size: 48px;
  margin-bottom: 16px;
  opacity: 0.6;
}

.empty-title {
  font-size: 18px;
  color: #2e3135;
  margin-bottom: 8px;
}

.empty-description {
  font-size: 14px;
  color: #8a919f;
  line-height: 1.6;
  margin: 0;
}

/* 评论列表 */
.comments-list {
  width: 100%;
}

/* 加载更多 */
.load-more-container {
  display: flex;
  justify-content: center;
  margin: 32px 0;
}

.load-more-btn {
  background: #fff;
  border: 1px solid #1e80ff;
  color: #1e80ff;
  padding: 12px 24px;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: 8px;
}

.load-more-btn:hover:not(:disabled) {
  background: #1e80ff;
  color: #fff;
}

.load-more-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.loading-icon {
  animation: spin 1s linear infinite;
}

/* 结束提示 */
.end-message {
  text-align: center;
  padding: 24px 0;
  color: #8a919f;
  font-size: 14px;
}

.end-icon {
  display: inline-block;
  margin-right: 8px;
}

/* 消息提示 */
.message-toast {
  position: fixed;
  top: 20px;
  right: 20px;
  background: #fff;
  border: 1px solid #e4e6ed;
  border-radius: 8px;
  padding: 12px 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  z-index: 1000;
  display: flex;
  align-items: center;
  gap: 8px;
  animation: slideIn 0.3s ease;
}

.message-toast.success {
  border-color: #52c41a;
  background: #f6ffed;
}

.message-toast.error {
  border-color: #ff4d4f;
  background: #fff2f0;
}

.message-text {
  font-size: 14px;
  color: #2e3135;
}

@keyframes slideIn {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

/* 响应式设计 */
@media (max-width: 768px) {
  .comments-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }

  .comments-title {
    font-size: 20px;
  }

  .sort-options {
    align-self: stretch;
    justify-content: flex-start;
  }

  .sort-btn {
    font-size: 13px;
    padding: 5px 12px;
  }

  .loading-container,
  .empty-state {
    padding: 40px 20px;
  }

  .empty-icon {
    font-size: 36px;
  }

  .empty-title {
    font-size: 16px;
  }

  .message-toast {
    top: 10px;
    right: 10px;
    left: 10px;
  }
}

/* 深色模式 */
.dark .comments-header {
  border-bottom-color: #333;
}

.dark .comments-title {
  color: #e0e0e0;
}

.dark .comments-subtitle {
  color: #b0b0b0;
}

.dark .sort-btn {
  background: #2a2a2a;
  border-color: #444;
  color: #b0b0b0;
}

.dark .sort-btn:hover {
  border-color: #1e80ff;
  color: #1e80ff;
}

.dark .sort-btn.active {
  background: #1e80ff;
  border-color: #1e80ff;
  color: #fff;
}

.dark .loading-text {
  color: #b0b0b0;
}

.dark .empty-title {
  color: #e0e0e0;
}

.dark .empty-description {
  color: #b0b0b0;
}

.dark .load-more-btn {
  background: #2a2a2a;
  border-color: #1e80ff;
  color: #1e80ff;
}

.dark .load-more-btn:hover:not(:disabled) {
  background: #1e80ff;
  color: #fff;
}

.dark .end-message {
  color: #b0b0b0;
}

.dark .message-toast {
  background: #333;
  border-color: #555;
}

.dark .message-text {
  color: #e0e0e0;
}
</style>