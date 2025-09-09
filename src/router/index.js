import Vue from 'vue'
import VueRouter from 'vue-router'

// 导入页面组件
import Home from '@/views/Home.vue'
import PostDetail from '@/views/PostDetail.vue'
// import Category from '@/views/Category.vue'
// import Tag from '@/views/Tag.vue'
import UserProfile from '@/views/UserProfile.vue'
// import WritePost from '@/views/WritePost.vue'
import Search from '@/views/Search.vue'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: { title: '首页' }
  },
  {
    path: '/post/:id',
    name: 'PostDetail',
    component: PostDetail,
    meta: { title: '文章详情' },
    props: true
  },
  // {
  //   path: '/category/:name',
  //   name: 'Category',
  //   component: Category,
  //   meta: { title: '分类' },
  //   props: true
  // },
  // {
  //   path: '/tag/:name',
  //   name: 'Tag',
  //   component: Tag,
  //   meta: { title: '标签' },
  //   props: true
  // },
  {
    path: '/user/:id',
    name: 'UserProfile',
    component: UserProfile,
    meta: { title: '用户主页' },
    props: true
  },
  // {
  //   path: '/write',
  //   name: 'WritePost',
  //   component: WritePost,
  //   meta: { title: '写文章', requiresAuth: true }
  // },
  {
    path: '/search',
    name: 'Search',
    component: Search,
    meta: { title: '搜索结果' }
  }
  // {
  //   path: '/about',
  //   name: 'About',
  //   component: () => import('@/views/About.vue'),
  //   meta: { title: '关于' }
  // },
  // {
  //   path: '*',
  //   name: 'NotFound',
  //   component: () => import('@/views/NotFound.vue'),
  //   meta: { title: '页面未找到' }
  // }
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { x: 0, y: 0 }
    }
  }
})

// 路由守卫
router.beforeEach((to, from, next) => {
  // 设置页面标题
  if (to.meta.title) {
    document.title = `${to.meta.title} - 技术博客`
  }
  
  // 检查需要认证的路由
  if (to.meta.requiresAuth) {
    const token = localStorage.getItem('token')
    if (!token) {
      next({
        path: '/login',
        query: { redirect: to.fullPath }
      })
    } else {
      next()
    }
  } else {
    next()
  }
})

export default router