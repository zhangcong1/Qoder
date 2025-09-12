<template>
  <footer class="footer">
    <div class="footer-container">
      <div class="footer-content">
        <p>&copy; 2024 技术博客. 保留所有权利.</p>
        <p>基于 Vue.js 构建，专注技术分享</p>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'BlogFooter'
}
</script>

<style scoped>
.footer {
  background: #2e3135;
  color: #e0e0e0;
  margin-top: auto;
  padding: 40px 0;
  text-align: center;
}

.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.footer-content p {
  margin: 8px 0;
  font-size: 14px;
}

.dark .footer {
  background: #0f0f0f;
  border-top: 1px solid #333;
}
</style>