<template>
  <div class="about">
    <div class="about-header">
      <h1>关于技术博客</h1>
      <p class="about-subtitle">分享技术，记录成长</p>
    </div>

    <div class="about-content">
      <section class="intro-section">
        <h2>我们的使命</h2>
        <p>
          技术博客致力于为开发者提供高质量的技术内容和学习资源。我们相信知识分享的力量，
          希望通过这个平台，让更多的开发者能够互相学习、共同进步。
        </p>
      </section>

      <section class="features-section">
        <h2>平台特色</h2>
        <div class="features-grid">
          <div class="feature-item">
            <div class="feature-icon">📚</div>
            <h3>丰富内容</h3>
            <p>涵盖前端、后端、移动开发、人工智能等多个技术领域</p>
          </div>
          <div class="feature-item">
            <div class="feature-icon">👥</div>
            <h3>专业作者</h3>
            <p>来自各大互联网公司的资深工程师分享实战经验</p>
          </div>
          <div class="feature-item">
            <div class="feature-icon">🔄</div>
            <h3>持续更新</h3>
            <p>跟进最新技术趋势，定期发布高质量技术文章</p>
          </div>
          <div class="feature-item">
            <div class="feature-icon">💬</div>
            <h3>互动交流</h3>
            <p>支持评论、点赞、收藏，与作者和其他读者互动</p>
          </div>
        </div>
      </section>

      <section class="tech-stack-section">
        <h2>技术栈</h2>
        <p>本网站使用以下技术构建：</p>
        <div class="tech-list">
          <span class="tech-item">Vue.js 2.6</span>
          <span class="tech-item">Vue Router</span>
          <span class="tech-item">Vuex</span>
          <span class="tech-item">ES6+</span>
          <span class="tech-item">CSS3</span>
          <span class="tech-item">响应式设计</span>
        </div>
      </section>

      <section class="contact-section">
        <h2>联系我们</h2>
        <div class="contact-info">
          <div class="contact-item">
            <span class="contact-icon">📧</span>
            <span>邮箱：contact@techblog.com</span>
          </div>
          <div class="contact-item">
            <span class="contact-icon">🌐</span>
            <span>网站：www.techblog.com</span>
          </div>
          <div class="contact-item">
            <span class="contact-icon">🐙</span>
            <span>GitHub：github.com/techblog</span>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AboutPage',
  created() {
    document.title = '关于我们 - 技术博客'
  }
}
</script>

<style scoped>
.about {
  max-width: 800px;
  margin: 0 auto;
  padding: 0 20px;
}

.about-header {
  text-align: center;
  padding: 48px 0;
  border-bottom: 1px solid #f4f5f5;
  margin-bottom: 48px;
}

.about-header h1 {
  font-size: 36px;
  font-weight: 700;
  color: #2e3135;
  margin: 0 0 16px 0;
}

.about-subtitle {
  font-size: 18px;
  color: #8a919f;
  margin: 0;
  font-style: italic;
}

.about-content {
  display: flex;
  flex-direction: column;
  gap: 48px;
}

section {
  background: #fff;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

section h2 {
  font-size: 24px;
  font-weight: 600;
  color: #2e3135;
  margin: 0 0 20px 0;
  padding-bottom: 8px;
  border-bottom: 2px solid #1e80ff;
}

section p {
  font-size: 16px;
  line-height: 1.8;
  color: #2e3135;
  margin: 0 0 16px 0;
}

section p:last-child {
  margin-bottom: 0;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px;
  margin-top: 24px;
}

.feature-item {
  text-align: center;
  padding: 24px;
  background: #f8f9fa;
  border-radius: 8px;
  transition: transform 0.2s;
}

.feature-item:hover {
  transform: translateY(-4px);
}

.feature-icon {
  font-size: 32px;
  margin-bottom: 16px;
}

.feature-item h3 {
  font-size: 18px;
  font-weight: 600;
  color: #2e3135;
  margin: 0 0 12px 0;
}

.feature-item p {
  font-size: 14px;
  color: #8a919f;
  margin: 0;
}

.tech-list {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 20px;
}

.tech-item {
  padding: 8px 16px;
  background: #f0f9ff;
  color: #1e80ff;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 20px;
}

.contact-item {
  display: flex;
  align-items: center;
  font-size: 16px;
  color: #2e3135;
}

.contact-icon {
  margin-right: 12px;
  font-size: 20px;
}

@media (max-width: 768px) {
  .about {
    padding: 0 16px;
  }

  .about-header {
    padding: 32px 0;
  }

  .about-header h1 {
    font-size: 28px;
  }

  .about-content {
    gap: 32px;
  }

  section {
    padding: 24px 20px;
  }

  section h2 {
    font-size: 20px;
  }

  .features-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .feature-item {
    padding: 20px;
  }

  .tech-list {
    gap: 8px;
  }

  .tech-item {
    padding: 6px 12px;
    font-size: 13px;
  }
}

.dark section {
  background: #2a2a2a;
}

.dark section h2 {
  color: #e0e0e0;
}

.dark section p {
  color: #e0e0e0;
}

.dark .about-header h1 {
  color: #e0e0e0;
}

.dark .about-subtitle {
  color: #b0b0b0;
}

.dark .feature-item {
  background: #333;
}

.dark .feature-item h3 {
  color: #e0e0e0;
}

.dark .feature-item p {
  color: #b0b0b0;
}

.dark .contact-item {
  color: #e0e0e0;
}
</style>