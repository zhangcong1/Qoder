import Vue from 'vue'

// 懒加载指令
import VueLazyload from 'vue-lazyload'

// 无限滚动
import InfiniteLoading from 'vue-infinite-loading'

// 全局过滤器
import * as filters from './filters'

// 全局指令
import * as directives from './directives'

// 全局混入
import globalMixin from './mixins/global'

// 注册懒加载
Vue.use(VueLazyload, {
  preLoad: 1.3,
  error: '/images/error.png',
  loading: '/images/loading.gif',
  attempt: 1,
  listenEvents: ['scroll', 'wheel', 'mousewheel', 'resize', 'animationend', 'transitionend']
})

// 注册无限滚动
Vue.use(InfiniteLoading)

// 注册全局过滤器
Object.keys(filters).forEach(key => {
  Vue.filter(key, filters[key])
})

// 注册全局指令
Object.keys(directives).forEach(key => {
  Vue.directive(key, directives[key])
})

// 注册全局混入
Vue.mixin(globalMixin)