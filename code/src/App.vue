<template>
  <div id="app" :class="{ 'dark': isDarkMode }">
    <Header />
    <div class="main-layout">
      <Sidebar />
      <main class="content-area">
        <router-view />
      </main>
    </div>
    <Footer />
  </div>
</template>

<script>
import { computed, onMounted } from 'vue'
import { useStore } from 'vuex'
import Header from './components/Header.vue'
import Sidebar from './components/Sidebar.vue'
import Footer from './components/Footer.vue'

export default {
  name: 'App',
  components: {
    Header,
    Sidebar,
    Footer
  },
  setup() {
    const store = useStore()
    
    // 计算属性
    const theme = computed(() => store.state.ui.theme)
    const isDarkMode = computed(() => theme.value === 'dark')
    
    // 生命周期
    onMounted(() => {
      // 加载用户数据和主题设置
      store.dispatch('ui/loadTheme')
      store.dispatch('user/loadUserFromStorage')
      store.dispatch('user/loadPreferences')
    })
    
    return {
      isDarkMode
    }
  }
}
</script>

<style>
/* 全局样式 */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html, body {
  height: 100%;
}

#app {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Ubuntu, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background: #f8f9fa;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-layout {
  display: flex;
  flex: 1;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

.content-area {
  flex: 1;
  padding: 24px;
  overflow-x: hidden;
}

/* 响应式布局 */
@media (max-width: 1024px) {
  .main-layout {
    flex-direction: column;
  }
  
  .content-area {
    padding: 16px;
  }
}

@media (max-width: 768px) {
  .content-area {
    padding: 12px;
  }
}

/* 深色模式 */
.dark {
  background: #1a1a1a;
  color: #e0e0e0;
}

.dark .content-area {
  background: #1a1a1a;
}

/* 滚动条样式 */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
}

::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}

.dark ::-webkit-scrollbar-track {
  background: #2a2a2a;
}

.dark ::-webkit-scrollbar-thumb {
  background: #555;
}

.dark ::-webkit-scrollbar-thumb:hover {
  background: #777;
}
</style>
