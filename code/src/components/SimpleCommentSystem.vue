<template>
  <div class="simple-comment-system">
    <!-- 评论区标题 -->
    <div class="comments-header">
      <h3 class="comments-title">
        评论 <span class="comment-count">({{ totalComments }})</span>
      </h3>
    </div>

    <!-- 评论发布表单 -->
    <div class="comment-form-section">
      <div class="comment-form">
        <h4>发表评论</h4>
        <textarea 
          v-model="newComment" 
          placeholder="写下你的想法..."
          rows="4"
          class="comment-textarea"
        ></textarea>
        <div class="form-actions">
          <button 
            @click="submitComment"
            :disabled="!newComment.trim() || submitting"
            class="submit-btn"
          >
            {{ submitting ? '发布中...' : '发布评论' }}
          </button>
        </div>
      </div>
    </div>

    <!-- 加载状态 -->
    <div v-if="loading" class="loading-container">
      <div class="loading-spinner"></div>
      <p>正在加载评论...</p>
    </div>

    <!-- 评论列表 -->
    <div v-else class="comments-list">
      <div v-if="displayComments.length === 0" class="empty-state">
        <div class="empty-icon">💬</div>
        <h4>暂无评论</h4>
        <p>来发表第一条评论吧！</p>
      </div>
      
      <div v-else>
        <div 
          v-for="comment in displayComments" 
          :key="comment.id"
          class="comment-item"
        >
          <div class="comment-header">
            <img 
              :src="comment.user.avatar" 
              :alt="comment.user.name"
              class="user-avatar"
            />
            <div class="user-info">
              <span class="user-name">{{ comment.user.name }}</span>
              <span class="user-level">{{ comment.user.level }}</span>
              <span class="comment-time">{{ formatTime(comment.publishTime) }}</span>
            </div>
          </div>
          
          <div class="comment-content">
            <p>{{ comment.content }}</p>
          </div>
          
          <div class="comment-actions">
            <button 
              @click="likeComment(comment.id)"
              class="like-btn"
              :class="{ liked: comment.isLiked }"
            >
              👍 {{ comment.likeCount }}
            </button>
            <button class="reply-btn">💬 回复</button>
          </div>
          
          <!-- 回复列表 -->
          <div v-if="comment.replies && comment.replies.length > 0" class="replies">
            <div 
              v-for="reply in comment.replies" 
              :key="reply.id"
              class="reply-item"
            >
              <div class="reply-header">
                <img 
                  :src="reply.user.avatar" 
                  :alt="reply.user.name"
                  class="user-avatar small"
                />
                <span class="user-name">{{ reply.user.name }}</span>
                <span class="comment-time">{{ formatTime(reply.publishTime) }}</span>
              </div>
              <div class="reply-content">
                <p>{{ reply.content }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 消息提示 -->
    <div v-if="message" class="message-toast" :class="messageType">
      {{ message }}
    </div>
  </div>
</template>

<script>
import { mapActions } from 'vuex'
import { mockAPI } from '@/data/mockData'

export default {
  name: 'SimpleCommentSystem',
  props: {
    articleId: {
      type: Number,
      required: true
    }
  },
  data() {
    return {
      loading: false,
      submitting: false,
      newComment: '',
      displayComments: [],
      totalComments: 0,
      message: '',
      messageType: 'success'
    }
  },
  async created() {
    console.log('SimpleCommentSystem created with articleId:', this.articleId)
    await this.loadComments()
  },
  methods: {
    ...mapActions('ui', ['showToast']),
    
    async loadComments() {
      console.log('Loading comments for article:', this.articleId)
      this.loading = true
      try {
        const response = await mockAPI.request(() => mockAPI.getComments(this.articleId))
        console.log('Comments response:', response)
        this.displayComments = response.data || []
        this.totalComments = response.total || 0
      } catch (error) {
        console.error('加载评论失败:', error)
        this.showMessage('加载评论失败', 'error')
      } finally {
        this.loading = false
      }
    },
    
    async submitComment() {
      if (!this.newComment.trim() || this.submitting) return
      
      this.submitting = true
      try {
        const commentData = {
          articleId: this.articleId,
          content: this.newComment.trim(),
          userId: 1,
          user: {
            id: 1,
            name: '当前用户',
            avatar: 'https://picsum.photos/40/40?random=99',
            level: '普通用户'
          }
        }
        
        const newComment = await mockAPI.request(() => mockAPI.addComment(commentData))
        this.displayComments.unshift(newComment)
        this.totalComments++
        this.newComment = ''
        this.showMessage('评论发布成功！', 'success')
      } catch (error) {
        console.error('发布评论失败:', error)
        this.showMessage('发布失败，请稍后重试', 'error')
      } finally {
        this.submitting = false
      }
    },
    
    async likeComment(commentId) {
      try {
        const updatedComment = await mockAPI.request(() => mockAPI.likeComment(commentId))
        if (updatedComment) {
          const index = this.displayComments.findIndex(c => c.id === commentId)
          if (index !== -1) {
            this.$set(this.displayComments, index, updatedComment)
          }
        }
      } catch (error) {
        console.error('点赞失败:', error)
        this.showMessage('点赞失败', 'error')
      }
    },
    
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
        return time.toLocaleDateString('zh-CN')
      }
    },
    
    showMessage(text, type = 'success') {
      this.message = text
      this.messageType = type
      setTimeout(() => {
        this.message = ''
      }, 3000)
    }
  }
}
</script>

<style scoped>
.simple-comment-system {
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
}

.comments-header {
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 2px solid #f4f5f5;
}

.comments-title {
  font-size: 24px;
  font-weight: 700;
  color: #2e3135;
  margin: 0;
}

.comment-count {
  color: #1e80ff;
}

.comment-form-section {
  margin-bottom: 32px;
}

.comment-form {
  background: #fff;
  border: 1px solid #f0f0f0;
  border-radius: 8px;
  padding: 20px;
}

.comment-form h4 {
  margin: 0 0 16px 0;
  font-size: 18px;
  color: #2e3135;
}

.comment-textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #e4e6ed;
  border-radius: 6px;
  font-size: 14px;
  line-height: 1.5;
  resize: vertical;
  font-family: inherit;
}

.comment-textarea:focus {
  outline: none;
  border-color: #1e80ff;
  box-shadow: 0 0 0 2px rgba(30, 128, 255, 0.1);
}

.form-actions {
  margin-top: 12px;
  text-align: right;
}

.submit-btn {
  background: #1e80ff;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}

.submit-btn:hover:not(:disabled) {
  background: #0066cc;
}

.submit-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.loading-container {
  text-align: center;
  padding: 40px;
}

.loading-spinner {
  width: 32px;
  height: 32px;
  border: 3px solid #f3f3f3;
  border-top: 3px solid #1e80ff;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 16px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
}

.empty-icon {
  font-size: 48px;
  margin-bottom: 16px;
  opacity: 0.6;
}

.empty-state h4 {
  margin-bottom: 8px;
  color: #2e3135;
}

.empty-state p {
  color: #8a919f;
}

.comment-item {
  border-radius: 8px;
  margin-bottom: 16px;
  padding: 16px;
  background: #fff;
  border: 1px solid #f0f0f0;
}

.comment-header {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
}

.user-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  margin-right: 12px;
}

.user-avatar.small {
  width: 32px;
  height: 32px;
}

.user-info {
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

.comment-content p {
  margin: 0;
  line-height: 1.6;
  color: #2e3135;
}

.comment-actions {
  display: flex;
  gap: 12px;
  margin-top: 12px;
}

.like-btn, .reply-btn {
  background: none;
  border: none;
  color: #8a919f;
  font-size: 12px;
  cursor: pointer;
  padding: 6px 8px;
  border-radius: 4px;
  transition: all 0.2s;
}

.like-btn:hover, .reply-btn:hover {
  background: #f5f5f5;
  color: #2e3135;
}

.like-btn.liked {
  color: #1e80ff;
}

.replies {
  margin-top: 16px;
  padding-left: 20px;
  border-left: 2px solid #f0f0f0;
}

.reply-item {
  margin-bottom: 12px;
  padding: 12px;
  background: #fafafa;
  border-radius: 6px;
}

.reply-header {
  display: flex;
  align-items: center;
  margin-bottom: 8px;
  gap: 8px;
}

.reply-content p {
  margin: 0;
  font-size: 14px;
  line-height: 1.5;
}

.message-toast {
  position: fixed;
  top: 20px;
  right: 20px;
  background: #52c41a;
  color: white;
  padding: 12px 16px;
  border-radius: 4px;
  z-index: 1000;
}

.message-toast.error {
  background: #ff4d4f;
}

@media (max-width: 768px) {
  .comment-form {
    padding: 16px;
  }
  
  .comment-item {
    padding: 12px;
  }
  
  .user-avatar {
    width: 32px;
    height: 32px;
  }
  
  .comments-title {
    font-size: 20px;
  }
}
</style>