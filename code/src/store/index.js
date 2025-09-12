import { createStore } from 'vuex'
import article from './modules/article'
import user from './modules/user'
import category from './modules/category'
import search from './modules/search'
import ui from './modules/ui'
import comment from './modules/comment'

// Vue.use(Vuex) // Vue3中不再需要

export default createStore({
  modules: {
    article,
    user,
    category,
    search,
    ui,
    comment
  },
  strict: process.env.NODE_ENV !== 'production'
})