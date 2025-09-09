import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'

// Element UI
import ElementUI from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css'

// 全局样式
import './styles/index.scss'

// 全局组件和指令
import './plugins'

Vue.config.productionTip = false

// 注册Element UI
Vue.use(ElementUI)

// 全局错误处理
Vue.config.errorHandler = (err, vm, info) => {
  console.error('Vue Error:', err, info)
  // 可以在这里添加错误上报逻辑
}

new Vue({
  router,
  store,
  render: h => h(App),
}).$mount('#app')
