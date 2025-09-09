<template>
  <el-dialog
    :visible.sync="dialogVisible"
    title="分享文章"
    width="400px"
    :before-close="handleClose"
  >
    <div class="share-content">
      <div class="share-article-info">
        <h4>{{ article.title }}</h4>
        <p>{{ article.summary }}</p>
      </div>
      
      <div class="share-options">
        <div class="share-item" @click="shareToWeChat">
          <div class="share-icon wechat">
            <i class="el-icon-chat-dot-square"></i>
          </div>
          <span>微信</span>
        </div>
        
        <div class="share-item" @click="shareToWeibo">
          <div class="share-icon weibo">
            <i class="el-icon-share"></i>
          </div>
          <span>微博</span>
        </div>
        
        <div class="share-item" @click="shareToQQ">
          <div class="share-icon qq">
            <i class="el-icon-chat-dot-round"></i>
          </div>
          <span>QQ</span>
        </div>
        
        <div class="share-item" @click="copyLink">
          <div class="share-icon link">
            <i class="el-icon-link"></i>
          </div>
          <span>复制链接</span>
        </div>
      </div>
      
      <div class="share-link">
        <el-input
          v-model="shareUrl"
          readonly
          size="small"
        >
          <el-button
            slot="append"
            @click="copyLink"
            size="small"
          >
            复制
          </el-button>
        </el-input>
      </div>
    </div>
  </el-dialog>
</template>

<script>
export default {
  name: 'ShareModal',
  
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    article: {
      type: Object,
      default: () => ({})
    }
  },
  
  computed: {
    dialogVisible: {
      get() {
        return this.visible
      },
      set(value) {
        this.$emit('update:visible', value)
      }
    },
    
    shareUrl() {
      return window.location.href
    },
    
    shareText() {
      return `${this.article.title} - ${this.article.summary || ''}`
    }
  },
  
  methods: {
    handleClose() {
      this.dialogVisible = false
    },
    
    shareToWeChat() {
      // 微信分享逻辑
      this.$message.info('请复制链接到微信分享')
    },
    
    shareToWeibo() {
      const url = `https://service.weibo.com/share/share.php?url=${encodeURIComponent(this.shareUrl)}&title=${encodeURIComponent(this.shareText)}`
      window.open(url, '_blank')
    },
    
    shareToQQ() {
      const url = `https://connect.qq.com/widget/shareqq/index.html?url=${encodeURIComponent(this.shareUrl)}&title=${encodeURIComponent(this.shareText)}`
      window.open(url, '_blank')
    },
    
    async copyLink() {
      try {
        await navigator.clipboard.writeText(this.shareUrl)
        this.$message.success('链接已复制到剪贴板')
      } catch (error) {
        // 降级方案
        const input = document.createElement('input')
        input.value = this.shareUrl
        document.body.appendChild(input)
        input.select()
        document.execCommand('copy')
        document.body.removeChild(input)
        this.$message.success('链接已复制到剪贴板')
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.share-content {
  padding: var(--spacing-md) 0;
}

.share-article-info {
  margin-bottom: var(--spacing-xl);
  padding-bottom: var(--spacing-lg);
  border-bottom: 1px solid var(--border-light);
  
  h4 {
    margin: 0 0 var(--spacing-sm) 0;
    color: var(--text-primary);
    font-size: var(--font-size-base);
  }
  
  p {
    margin: 0;
    color: var(--text-secondary);
    font-size: var(--font-size-sm);
    line-height: 1.5;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
}

.share-options {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--spacing-lg);
  margin-bottom: var(--spacing-xl);
}

.share-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-sm);
  cursor: pointer;
  padding: var(--spacing-md);
  border-radius: var(--border-radius-base);
  transition: background var(--transition-base);
  
  &:hover {
    background: var(--bg-tertiary);
  }
  
  span {
    font-size: var(--font-size-sm);
    color: var(--text-secondary);
  }
}

.share-icon {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  
  i {
    font-size: 20px;
  }
  
  &.wechat {
    background: #07c160;
  }
  
  &.weibo {
    background: #e6162d;
  }
  
  &.qq {
    background: #12b7f5;
  }
  
  &.link {
    background: var(--text-tertiary);
  }
}

.share-link {
  .el-input {
    ::v-deep .el-input__inner {
      font-size: var(--font-size-sm);
    }
  }
}
</style>