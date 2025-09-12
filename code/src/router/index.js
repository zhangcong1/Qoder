import { createRouter, createWebHistory } from 'vue-router'

// Vue.use(VueRouter) // Vue3中不再需要

// 路由组件懒加载
const Home = () => import('@/views/Home.vue')
const CategoryPage = () => import('@/views/CategoryPage.vue')
const ArticleDetail = () => import('@/views/ArticleDetailPage.vue')
const TagPage = () => import('@/views/TagPage.vue')
const SearchResults = () => import('@/views/SearchResults.vue')
const About = () => import('@/views/About.vue')

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: {
      title: '首页 - 技术博客'
    }
  },
  {
    path: '/category/:slug',
    name: 'CategoryPage',
    component: CategoryPage,
    props: true,
    meta: {
      title: '分类 - 技术博客'
    }
  },
  {
    path: '/article/:id',
    name: 'ArticleDetail',
    component: ArticleDetail,
    props: route => ({ id: parseInt(route.params.id) }),
    meta: {
      title: '文章详情 - 技术博客'
    }
  },
  {
    path: '/tag/:name',
    name: 'TagPage',
    component: TagPage,
    props: true,
    meta: {
      title: '标签 - 技术博客'
    }
  },
  {
    path: '/search',
    name: 'SearchResults',
    component: SearchResults,
    props: route => ({ keyword: route.query.q }),
    meta: {
      title: '搜索结果 - 技术博客'
    }
  },
  {
    path: '/about',
    name: 'About',
    component: About,
    meta: {
      title: '关于 - 技术博客'
    }
  },
  {
    // 404 页面
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFound.vue'),
    meta: {
      title: '页面未找到 - 技术博客'
    }
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0, left: 0 }
    }
  }
})

// 路由守卫 - 设置页面标题
router.beforeEach((to, from, next) => {
  if (to.meta.title) {
    document.title = to.meta.title
  }
  next()
})

export default router