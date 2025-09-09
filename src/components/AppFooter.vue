<template>
  <footer class="app-footer">
    <div class="footer-container">
      <!-- 主要内容区域 -->
      <div class="footer-main">
        <!-- 网站信息 -->
        <div class="footer-section">
          <div class="footer-logo">
            <img src="/images/logo.png" alt="技术博客" class="logo-image">
            <span class="logo-text">技术博客</span>
          </div>
          <p class="footer-description">
            专注于技术分享与交流的开发者社区，致力于为开发者提供优质的技术内容和良好的学习体验。
          </p>
          <div class="social-links">
            <a href="#" class="social-link" title="GitHub">
              <i class="el-icon-link"></i>
            </a>
            <a href="#" class="social-link" title="微博">
              <i class="el-icon-share"></i>
            </a>
            <a href="#" class="social-link" title="微信公众号">
              <i class="el-icon-chat-dot-square"></i>
            </a>
            <a href="#" class="social-link" title="知乎">
              <i class="el-icon-question"></i>
            </a>
          </div>
        </div>
        
        <!-- 快速链接 -->
        <div class="footer-section">
          <h4 class="footer-title">快速导航</h4>
          <ul class="footer-links">
            <li><router-link to="/">首页</router-link></li>
            <li><router-link to="/category/frontend">前端开发</router-link></li>
            <li><router-link to="/category/backend">后端开发</router-link></li>
            <li><router-link to="/category/mobile">移动开发</router-link></li>
            <li><router-link to="/tags">标签云</router-link></li>
            <li><router-link to="/archives">文章归档</router-link></li>
          </ul>
        </div>
        
        <!-- 社区服务 -->
        <div class="footer-section">
          <h4 class="footer-title">社区服务</h4>
          <ul class="footer-links">
            <li><router-link to="/write">写文章</router-link></li>
            <li><router-link to="/help">使用帮助</router-link></li>
            <li><router-link to="/feedback">意见反馈</router-link></li>
            <li><router-link to="/contact">联系我们</router-link></li>
            <li><router-link to="/sponsors">赞助支持</router-link></li>
            <li><router-link to="/jobs">招聘信息</router-link></li>
          </ul>
        </div>
        
        <!-- 下载应用 -->
        <div class="footer-section">
          <h4 class="footer-title">移动应用</h4>
          <div class="app-downloads">
            <a href="#" class="download-link">
              <img src="/images/download-ios.png" alt="下载iOS版本" class="download-badge">
            </a>
            <a href="#" class="download-link">
              <img src="/images/download-android.png" alt="下载Android版本" class="download-badge">
            </a>
          </div>
          <div class="qr-code">
            <img src="/images/wechat-qr.png" alt="微信扫码关注" class="qr-image">
            <p class="qr-text">微信扫码关注</p>
          </div>
        </div>
      </div>
      
      <!-- 底部版权信息 -->
      <div class="footer-bottom">
        <div class="copyright">
          <p>&copy; {{ currentYear }} 技术博客. All rights reserved.</p>
          <div class="legal-links">
            <router-link to="/privacy">隐私政策</router-link>
            <span class="separator">|</span>
            <router-link to="/terms">服务条款</router-link>
            <span class="separator">|</span>
            <router-link to="/about">关于我们</router-link>
          </div>
        </div>
        <div class="beian">
          <p>
            <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener">
              京ICP备xxxxxxxx号-1
            </a>
          </p>
          <p>
            <img src="/images/beian-icon.png" alt="备案图标" class="beian-icon">
            <a href="#" target="_blank" rel="noopener">
              京公网安备 xxxxxxxxxxxxxxxx号
            </a>
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'AppFooter',
  
  computed: {
    currentYear() {
      return new Date().getFullYear()
    }
  }
}
</script>

<style lang="scss" scoped>
.app-footer {
  background: var(--bg-secondary);
  border-top: 1px solid var(--border-light);
  margin-top: auto;
}

.footer-container {
  max-width: var(--content-max-width);
  margin: 0 auto;
  padding: var(--spacing-2xl) var(--spacing-lg) var(--spacing-lg);
  
  @media (max-width: 768px) {
    padding: var(--spacing-xl) var(--spacing-md) var(--spacing-md);
  }
}

.footer-main {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: var(--spacing-2xl);
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr 1fr;
    gap: var(--spacing-xl);
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: var(--spacing-lg);
  }
}

.footer-section {
  &:first-child {
    @media (max-width: 1024px) {
      grid-column: 1 / -1;
    }
  }
}

.footer-logo {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-md);
  
  .logo-image {
    width: 32px;
    height: 32px;
  }
  
  .logo-text {
    font-size: 20px;
    font-weight: 600;
    color: var(--text-primary);
  }
}

.footer-description {
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: var(--spacing-lg);
  max-width: 400px;
}

.social-links {
  display: flex;
  gap: var(--spacing-md);
}

.social-link {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--bg-tertiary);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-secondary);
  text-decoration: none;
  transition: all 0.2s ease;
  
  &:hover {
    background: var(--primary-color);
    color: white;
    transform: translateY(-2px);
  }
  
  i {
    font-size: 16px;
  }
}

.footer-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: var(--spacing-md);
}

.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
  
  li {
    margin-bottom: var(--spacing-sm);
    
    a {
      color: var(--text-secondary);
      text-decoration: none;
      font-size: 14px;
      transition: color 0.2s ease;
      
      &:hover {
        color: var(--primary-color);
      }
    }
  }
}

.app-downloads {
  margin-bottom: var(--spacing-lg);
}

.download-link {
  display: block;
  margin-bottom: var(--spacing-sm);
  
  .download-badge {
    height: 40px;
    transition: transform 0.2s ease;
    
    &:hover {
      transform: scale(1.05);
    }
  }
}

.qr-code {
  text-align: center;
  
  .qr-image {
    width: 80px;
    height: 80px;
    border-radius: 8px;
  }
  
  .qr-text {
    font-size: 12px;
    color: var(--text-tertiary);
    margin-top: var(--spacing-xs);
    margin-bottom: 0;
  }
}

.footer-bottom {
  border-top: 1px solid var(--border-light);
  padding-top: var(--spacing-lg);
  margin-top: var(--spacing-2xl);
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: var(--spacing-md);
    text-align: center;
  }
}

.copyright {
  p {
    margin: 0 0 var(--spacing-xs) 0;
    font-size: 14px;
    color: var(--text-tertiary);
  }
}

.legal-links {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  
  @media (max-width: 768px) {
    justify-content: center;
  }
  
  a {
    font-size: 12px;
    color: var(--text-tertiary);
    text-decoration: none;
    
    &:hover {
      color: var(--primary-color);
    }
  }
  
  .separator {
    color: var(--text-tertiary);
    font-size: 12px;
  }
}

.beian {
  text-align: right;
  
  @media (max-width: 768px) {
    text-align: center;
  }
  
  p {
    margin: 0 0 var(--spacing-xs) 0;
    font-size: 12px;
    color: var(--text-tertiary);
    display: flex;
    align-items: center;
    justify-content: flex-end;
    
    @media (max-width: 768px) {
      justify-content: center;
    }
    
    a {
      color: var(--text-tertiary);
      text-decoration: none;
      
      &:hover {
        color: var(--primary-color);
      }
    }
  }
  
  .beian-icon {
    width: 14px;
    height: 14px;
    margin-right: var(--spacing-xs);
  }
}
</style>