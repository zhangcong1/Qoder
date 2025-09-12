<template>
  <div class="comment-form">
    <!-- 表单标题 -->
    <div v-if="title" class="form-title">
      <h3>{{ title }}</h3>
    </div>

    <!-- 评论输入框 -->
    <div class="form-content">
      <div class="input-container">
        <textarea
          ref="commentInput"
          v-model="content"
          :placeholder="placeholder"
          class="comment-input"
          :rows="rows"
          maxlength="1000"
          @input="handleInput"
          @keydown="handleKeyDown"
        ></textarea>
        
        <!-- 字符计数 -->
        <div class="char-count">
          <span :class="{ 'over-limit': content.length > 1000 }">
            {{ content.length }}/1000
          </span>
        </div>
      </div>

      <!-- 表情和工具栏 -->
      <div class="toolbar">
        <div ref="emojiPicker" class="emoji-picker">
          <button 
            type="button"
            class="emoji-btn"
            @click="toggleEmojiPicker"
          >
            😊
          </button>
          
          <!-- 表情选择器 -->
          <div v-if="showEmojiPicker" class="emoji-panel">
            <div class="emoji-grid">
              <button
                v-for="emoji in commonEmojis"
                :key="emoji"
                type="button"
                class="emoji-item"
                @click="insertEmoji(emoji)"
              >
                {{ emoji }}
              </button>
            </div>
          </div>
        </div>
        
        <!-- 快捷键提示 -->
        <div class="shortcuts-hint">
          <span class="hint-text">Ctrl + Enter 快速发布</span>
        </div>
      </div>

      <!-- 操作按钮 -->
      <div class="form-actions">
        <button
          v-if="showCancel"
          type="button"
          class="cancel-btn"
          @click="handleCancel"
        >
          取消
        </button>
        
        <button
          type="button"
          class="submit-btn"
          :disabled="!canSubmit || isSubmitting"
          @click="handleSubmit"
        >
          <span v-if="isSubmitting" class="loading-icon">⏳</span>
          <span>{{ submitText }}</span>
        </button>
      </div>
    </div>

    <!-- 用户信息显示 -->
    <div v-if="showUserInfo" class="user-info">
      <img 
        :src="currentUser.avatar || defaultAvatar" 
        :alt="currentUser.name || '游客'"
        class="user-avatar"
      />
      <span class="user-name">{{ currentUser.name || '游客用户' }}</span>
    </div>
  </div>
</template>

<script>
import { mapState, mapGetters, mapActions } from 'vuex'

export default {
  name: 'CommentForm',
  props: {
    articleId: {
      type: Number,
      required: true
    },
    parentId: {
      type: Number,
      default: null
    },
    title: {
      type: String,
      default: ''
    },
    placeholder: {
      type: String,
      default: '写下你的评论...'
    },
    submitText: {
      type: String,
      default: '发布评论'
    },
    showCancel: {
      type: Boolean,
      default: false
    },
    showUserInfo: {
      type: Boolean,
      default: true
    },
    rows: {
      type: Number,
      default: 4
    },
    autoFocus: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      content: '',
      showEmojiPicker: false,
      commonEmojis: [
        '😊', '😄', '🤔', '👍', '👎', '❤️', '🎉', '🔥',
        '💯', '👌', '🙏', '😭', '😅', '😍', '🤝', '💪'
      ],
      defaultAvatar: 'https://picsum.photos/40/40?random=99'
    }
  },
  computed: {
    ...mapState('user', ['userInfo']),
    ...mapState('comment', ['addingComment']),
    
    currentUser() {
      return this.userInfo || {
        id: 1,
        name: '游客用户',
        avatar: this.defaultAvatar,
        level: '普通用户'
      }
    },
    
    canSubmit() {
      return this.content.trim().length > 0 && this.content.length <= 1000
    },
    
    isSubmitting() {
      return this.addingComment
    }
  },
  mounted() {
    if (this.autoFocus) {
      this.$nextTick(() => {
        const textarea = this.$refs.commentInput
        if (textarea) {
          textarea.focus()
        }
      })
    }
    
    // 点击外部关闭表情选择器
    document.addEventListener('click', this.handleDocumentClick)
  },
  beforeDestroy() {
    document.removeEventListener('click', this.handleDocumentClick)
  },
  methods: {
    ...mapActions('comment', ['addComment']),
    
    handleInput() {
      // 自动调整textarea高度
      this.$nextTick(() => {
        const textarea = this.$refs.commentInput
        if (textarea) {
          textarea.style.height = 'auto'
          textarea.style.height = Math.min(textarea.scrollHeight, 200) + 'px'
        }
      })
    },
    
    handleKeyDown(event) {
      // Ctrl + Enter 快速提交
      if (event.ctrlKey && event.key === 'Enter') {
        event.preventDefault()
        this.handleSubmit()
      }
    },
    
    async handleSubmit() {
      if (!this.canSubmit || this.isSubmitting) return
      
      try {
        const commentData = {
          articleId: this.articleId,
          parentId: this.parentId,
          content: this.content.trim(),
          userId: this.currentUser?.id || 1,
          user: this.currentUser || {
            id: 1,
            name: '游客用户',
            avatar: this.defaultAvatar,
            level: '普通用户'
          }
        }
        
        const newComment = await this.addComment(commentData)
        
        // 清空表单
        this.content = ''
        this.showEmojiPicker = false
        
        // 触发成功事件
        this.$emit('submit', newComment)
        
        // 显示成功提示
        this.$emit('success', '评论发布成功！')
        
      } catch (error) {
        console.error('发布评论失败:', error)
        this.$emit('error', '评论发布失败，请稍后重试')
      }
    },
    
    handleCancel() {
      this.content = ''
      this.showEmojiPicker = false
      this.$emit('cancel')
    },
    
    toggleEmojiPicker() {
      this.showEmojiPicker = !this.showEmojiPicker
    },
    
    insertEmoji(emoji) {
      const textarea = this.$refs.commentInput
      if (textarea) {
        const start = textarea.selectionStart
        const end = textarea.selectionEnd
        
        this.content = this.content.substring(0, start) + emoji + this.content.substring(end)
        
        // 恢复光标位置
        this.$nextTick(() => {
          const newPosition = start + emoji.length
          textarea.setSelectionRange(newPosition, newPosition)
          textarea.focus()
        })
      }
      
      this.showEmojiPicker = false
    },
    
    handleDocumentClick(event) {
      const emojiPicker = this.$refs.emojiPicker
      if (emojiPicker && !emojiPicker.contains(event.target)) {
        this.showEmojiPicker = false
      }
    }
  }
}
</script>

<style scoped>
.comment-form {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  border: 1px solid #f0f0f0;
}

.form-title h3 {
  margin: 0 0 16px 0;
  font-size: 18px;
  font-weight: 600;
  color: #2e3135;
}

.form-content {
  margin-bottom: 16px;
}

.input-container {
  position: relative;
  margin-bottom: 12px;
}

.comment-input {
  width: 100%;
  min-height: 80px;
  padding: 12px;
  border: 1px solid #e4e6ed;
  border-radius: 6px;
  font-size: 14px;
  line-height: 1.5;
  resize: none;
  transition: border-color 0.2s ease;
  font-family: inherit;
}

.comment-input:focus {
  outline: none;
  border-color: #1e80ff;
  box-shadow: 0 0 0 2px rgba(30, 128, 255, 0.1);
}

.comment-input::placeholder {
  color: #8a919f;
}

.char-count {
  position: absolute;
  bottom: 8px;
  right: 12px;
  font-size: 12px;
  color: #8a919f;
}

.char-count .over-limit {
  color: #ff4757;
}

.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.emoji-picker {
  position: relative;
}

.emoji-btn {
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
  padding: 6px;
  border-radius: 4px;
  transition: background-color 0.2s ease;
}

.emoji-btn:hover {
  background: #f5f5f5;
}

.emoji-panel {
  position: absolute;
  top: 100%;
  left: 0;
  background: #fff;
  border: 1px solid #e4e6ed;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  padding: 12px;
  z-index: 1000;
  min-width: 240px;
}

.emoji-grid {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 4px;
}

.emoji-item {
  background: none;
  border: none;
  font-size: 16px;
  cursor: pointer;
  padding: 6px;
  border-radius: 4px;
  transition: background-color 0.2s ease;
}

.emoji-item:hover {
  background: #f5f5f5;
}

.shortcuts-hint {
  font-size: 12px;
  color: #8a919f;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.cancel-btn,
.submit-btn {
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: 6px;
}

.cancel-btn {
  background: #fff;
  border: 1px solid #e4e6ed;
  color: #8a919f;
}

.cancel-btn:hover {
  border-color: #1e80ff;
  color: #1e80ff;
}

.submit-btn {
  background: #1e80ff;
  border: 1px solid #1e80ff;
  color: #fff;
}

.submit-btn:hover:not(:disabled) {
  background: #0066cc;
  border-color: #0066cc;
}

.submit-btn:disabled {
  background: #f5f5f5;
  border-color: #e4e6ed;
  color: #8a919f;
  cursor: not-allowed;
}

.loading-icon {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-top: 12px;
  border-top: 1px solid #f0f0f0;
  font-size: 12px;
  color: #8a919f;
}

.user-avatar {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  object-fit: cover;
}

.user-name {
  font-weight: 500;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .comment-form {
    padding: 16px;
  }

  .form-title h3 {
    font-size: 16px;
  }

  .comment-input {
    font-size: 16px; /* 防止iOS缩放 */
  }

  .toolbar {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }

  .shortcuts-hint {
    display: none;
  }

  .emoji-panel {
    min-width: 200px;
  }

  .emoji-grid {
    grid-template-columns: repeat(6, 1fr);
  }

  .form-actions {
    justify-content: stretch;
  }

  .cancel-btn,
  .submit-btn {
    flex: 1;
  }
}

/* 深色模式 */
.dark .comment-form {
  background: #2a2a2a;
  border-color: #444;
}

.dark .form-title h3 {
  color: #e0e0e0;
}

.dark .comment-input {
  background: #333;
  border-color: #555;
  color: #e0e0e0;
}

.dark .comment-input:focus {
  border-color: #1e80ff;
}

.dark .comment-input::placeholder {
  color: #b0b0b0;
}

.dark .char-count {
  color: #b0b0b0;
}

.dark .emoji-btn:hover {
  background: #3a3a3a;
}

.dark .emoji-panel {
  background: #333;
  border-color: #555;
}

.dark .emoji-item:hover {
  background: #3a3a3a;
}

.dark .shortcuts-hint {
  color: #b0b0b0;
}

.dark .cancel-btn {
  background: #333;
  border-color: #555;
  color: #b0b0b0;
}

.dark .cancel-btn:hover {
  border-color: #1e80ff;
  color: #1e80ff;
}

.dark .user-info {
  border-top-color: #444;
  color: #b0b0b0;
}
</style>