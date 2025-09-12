<template>
  <div class="comment-item" :class="{ 'is-reply': isReply }">
    <!-- 评论头部信息 -->
    <div class="comment-header">
      <div class="user-info">
        <img 
          :src="comment.user.avatar" 
          :alt="comment.user.name"
          class="user-avatar"
        />
        <div class="user-details">
          <span class="user-name">{{ comment.user.name }}</span>
          <span class="user-level">{{ comment.user.level }}</span>
        </div>
      </div>
      <div class="comment-time">
        {{ formatTime(comment.publishTime) }}
      </div>
    </div>

    <!-- 评论内容 -->
    <div class="comment-content">
      <p>{{ comment.content }}</p>
    </div>

    <!-- 评论操作栏 -->
    <div class="comment-actions">
      <button 
        class="action-btn like-btn"
        :class="{ 'liked': comment.isLiked }"
        @click="handleLike"
      >
        <span class="like-icon">👍</span>
        <span class="like-text">{{ comment.isLiked ? '已赞' : '点赞' }}</span>
        <span v-if="comment.likeCount > 0" class="like-count">({{ comment.likeCount }})</span>
      </button>
      
      <button 
        class="action-btn reply-btn"
        @click="handleReply"
      >
        <span class="reply-icon">💬</span>
        <span class="reply-text">回复</span>
      </button>
      
      <button 
        v-if="canDelete"
        class="action-btn delete-btn"
        @click="handleDelete"
      >
        <span class="delete-icon">🗑️</span>
        <span class="delete-text">删除</span>
      </button>
    </div>

    <!-- 回复表单 -->
    <div v-if="showReplyForm" class="reply-form-container">
      <CommentForm
        :article-id="comment.articleId"
        :parent-id="comment.id"
        :placeholder="`回复 @${comment.user.name}：`"
        @submit="handleReplySubmit"
        @cancel="handleReplyCancel"
      />
    </div>

    <!-- 回复列表 -->
    <div v-if="comment.replies && comment.replies.length > 0" class="replies-container">
      <div class="replies-header">
        <span class="replies-count">{{ comment.replies.length }} 条回复</span>
        <button 
          v-if="comment.replies.length > 3 && !showAllReplies"
          class="show-all-btn"
          @click="showAllReplies = true"
        >
          展开全部回复
        </button>
      </div>
      
      <div class="replies-list">
        <CommentItem
          v-for="(reply, index) in displayReplies"
          :key="reply.id"
          :comment="reply"
          :is-reply="true"
          @like="$emit('like', $event)"
          @reply="$emit('reply', $event)"
          @delete="$emit('delete', $event)"
        />
        
        <button 
          v-if="comment.replies.length > 3 && showAllReplies && comment.replies.length > displayReplies.length"
          class="load-more-replies-btn"
          @click="loadMoreReplies"
        >
          加载更多回复...
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import CommentForm from './CommentForm.vue'

export default {
  name: 'CommentItem',
  components: {
    CommentForm
  },
  props: {
    comment: {
      type: Object,
      required: true
    },
    isReply: {
      type: Boolean,
      default: false
    },
    currentUserId: {
      type: Number,
      default: null
    }
  },
  data() {
    return {
      showReplyForm: false,
      showAllReplies: false,
      displayRepliesCount: 3
    }
  },
  computed: {
    canDelete() {
      // 简单的权限判断：当前用户可以删除自己的评论
      return this.currentUserId && this.comment.userId === this.currentUserId
    },
    
    displayReplies() {
      if (!this.comment.replies) return []
      
      if (this.showAllReplies) {
        return this.comment.replies.slice(0, this.displayRepliesCount)
      }
      
      return this.comment.replies.slice(0, 3)
    }
  },
  methods: {
    formatTime(timeString) {
      const now = new Date()
      const time = new Date(timeString)
      const diffMs = now - time
      const diffMinutes = Math.floor(diffMs / (1000 * 60))
      const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
      const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

      if (diffMinutes < 1) {
        return '刚刚'
      } else if (diffMinutes < 60) {
        return `${diffMinutes}分钟前`
      } else if (diffHours < 24) {
        return `${diffHours}小时前`
      } else if (diffDays < 7) {
        return `${diffDays}天前`
      } else {
        return time.toLocaleDateString('zh-CN', {
          year: 'numeric',
          month: 'short',
          day: 'numeric'
        })
      }
    },
    
    handleLike() {
      this.$emit('like', this.comment.id)
    },
    
    handleReply() {
      this.showReplyForm = !this.showReplyForm
    },
    
    handleDelete() {
      if (confirm('确定要删除这条评论吗？')) {
        this.$emit('delete', this.comment.id)
      }
    },
    
    handleReplySubmit(replyData) {
      this.$emit('reply', replyData)
      this.showReplyForm = false
    },
    
    handleReplyCancel() {
      this.showReplyForm = false
    },
    
    loadMoreReplies() {
      this.displayRepliesCount += 5
    }
  }
}
</script>

<style scoped>
.comment-item {
  border-radius: 8px;
  margin-bottom: 16px;
  transition: all 0.2s ease;
}

.comment-item.is-reply {
  margin-left: 48px;
  padding-left: 16px;
  border-left: 2px solid #f0f0f0;
  background: #fafafa;
}

.comment-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
}

.user-details {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.user-name {
  font-weight: 600;
  color: #2e3135;
  font-size: 14px;
}

.user-level {
  font-size: 12px;
  color: #8a919f;
}

.comment-time {
  font-size: 12px;
  color: #8a919f;
}

.comment-content {
  margin: 12px 0;
  line-height: 1.6;
}

.comment-content p {
  margin: 0;
  color: #2e3135;
  font-size: 14px;
  word-break: break-word;
}

.comment-actions {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 12px;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  background: none;
  border: none;
  color: #8a919f;
  font-size: 12px;
  cursor: pointer;
  padding: 6px 8px;
  border-radius: 4px;
  transition: all 0.2s ease;
}

.action-btn:hover {
  background: #f5f5f5;
  color: #2e3135;
}

.like-btn.liked {
  color: #1e80ff;
}

.like-btn.liked:hover {
  color: #0066cc;
}

.delete-btn:hover {
  color: #ff4757;
  background: #fff5f5;
}

.reply-form-container {
  margin-top: 16px;
  padding: 16px;
  background: #f8f9fa;
  border-radius: 8px;
}

.replies-container {
  margin-top: 16px;
}

.replies-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid #f0f0f0;
}

.replies-count {
  font-size: 12px;
  color: #8a919f;
  font-weight: 500;
}

.show-all-btn,
.load-more-replies-btn {
  background: none;
  border: none;
  color: #1e80ff;
  font-size: 12px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 4px;
  transition: all 0.2s ease;
}

.show-all-btn:hover,
.load-more-replies-btn:hover {
  background: #f0f8ff;
}

.replies-list {
  margin-top: 8px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .comment-item.is-reply {
    margin-left: 24px;
    padding-left: 12px;
  }

  .user-avatar {
    width: 32px;
    height: 32px;
  }

  .comment-actions {
    gap: 12px;
  }

  .action-btn {
    font-size: 11px;
    padding: 4px 6px;
  }
}

/* 深色模式 */
.dark .comment-item.is-reply {
  background: #2a2a2a;
  border-left-color: #444;
}

.dark .user-name {
  color: #e0e0e0;
}

.dark .user-level,
.dark .comment-time {
  color: #b0b0b0;
}

.dark .comment-content p {
  color: #e0e0e0;
}

.dark .action-btn {
  color: #b0b0b0;
}

.dark .action-btn:hover {
  background: #3a3a3a;
  color: #e0e0e0;
}

.dark .reply-form-container {
  background: #333;
}

.dark .replies-header {
  border-bottom-color: #444;
}

.dark .replies-count {
  color: #b0b0b0;
}
</style>