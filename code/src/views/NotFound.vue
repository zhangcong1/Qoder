<template>
  <div class="not-found">
    <div class="not-found-content">
      <div class="error-code">404</div>
      <h1 class="error-title">页面未找到</h1>
      <p class="error-description">
        抱歉，您访问的页面不存在。可能是链接错误或页面已被删除。
      </p>
      <div class="error-actions">
        <router-link to="/" class="home-btn">返回首页</router-link>
        <button class="back-btn" @click="goBack">返回上页</button>
      </div>
    </div>
    
    <div class="suggestions">
      <h3>您可以尝试：</h3>
      <ul class="suggestions-list">
        <li>检查网址是否正确</li>
        <li>浏览 <router-link to="/">首页</router-link> 查看最新文章</li>
        <li>使用搜索功能查找相关内容</li>
        <li>查看 <router-link to="/category/frontend">热门分类</router-link></li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  name: 'NotFound',
  methods: {
    goBack() {
      if (window.history.length > 1) {
        this.$router.go(-1)
      } else {
        this.$router.push('/')
      }
    }
  },
  created() {
    document.title = '页面未找到 - 技术博客'
  }
}
</script>

<style scoped>
.not-found {
  max-width: 600px;
  margin: 0 auto;
  padding: 60px 20px;
  text-align: center;
}

.not-found-content {
  background: #fff;
  border-radius: 12px;
  padding: 48px 32px;
  margin-bottom: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.error-code {
  font-size: 120px;
  font-weight: 700;
  color: #1e80ff;
  margin-bottom: 24px;
  text-shadow: 0 4px 8px rgba(30, 128, 255, 0.2);
}

.error-title {
  font-size: 28px;
  font-weight: 600;
  color: #2e3135;
  margin: 0 0 16px 0;
}

.error-description {
  font-size: 16px;
  color: #8a919f;
  line-height: 1.6;
  margin: 0 0 32px 0;
}

.error-actions {
  display: flex;
  justify-content: center;
  gap: 16px;
}

.home-btn,
.back-btn {
  padding: 12px 24px;
  border-radius: 6px;
  font-size: 16px;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.2s;
  border: none;
}

.home-btn {
  background: #1e80ff;
  color: #fff;
}

.home-btn:hover {
  background: #0066cc;
  transform: translateY(-2px);
}

.back-btn {
  background: #f4f5f5;
  color: #2e3135;
}

.back-btn:hover {
  background: #e4e6ea;
  transform: translateY(-2px);
}

.suggestions {
  background: #fff;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  text-align: left;
}

.suggestions h3 {
  font-size: 18px;
  font-weight: 600;
  color: #2e3135;
  margin: 0 0 16px 0;
  text-align: center;
}

.suggestions-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.suggestions-list li {
  padding: 8px 0;
  color: #8a919f;
  font-size: 14px;
  position: relative;
  padding-left: 20px;
}

.suggestions-list li::before {
  content: '•';
  position: absolute;
  left: 0;
  color: #1e80ff;
  font-weight: bold;
}

.suggestions-list a {
  color: #1e80ff;
  text-decoration: none;
  font-weight: 500;
}

.suggestions-list a:hover {
  text-decoration: underline;
}

@media (max-width: 768px) {
  .not-found {
    padding: 40px 16px;
  }

  .not-found-content {
    padding: 32px 24px;
  }

  .error-code {
    font-size: 80px;
  }

  .error-title {
    font-size: 24px;
  }

  .error-description {
    font-size: 14px;
  }

  .error-actions {
    flex-direction: column;
    gap: 12px;
  }

  .home-btn,
  .back-btn {
    width: 100%;
  }

  .suggestions {
    padding: 24px 20px;
  }
}

@media (max-width: 480px) {
  .error-code {
    font-size: 60px;
  }

  .error-title {
    font-size: 20px;
  }

  .suggestions {
    padding: 20px 16px;
  }
}

.dark .not-found-content {
  background: #2a2a2a;
}

.dark .error-title {
  color: #e0e0e0;
}

.dark .error-description {
  color: #b0b0b0;
}

.dark .back-btn {
  background: #333;
  color: #e0e0e0;
}

.dark .back-btn:hover {
  background: #444;
}

.dark .suggestions {
  background: #2a2a2a;
}

.dark .suggestions h3 {
  color: #e0e0e0;
}

.dark .suggestions-list li {
  color: #b0b0b0;
}
</style>