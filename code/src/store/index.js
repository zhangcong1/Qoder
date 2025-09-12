import Vue from 'vue'
import Vuex from 'vuex'
import article from './modules/article'
import user from './modules/user'
import category from './modules/category'
import search from './modules/search'
import ui from './modules/ui'
import comment from './modules/comment'

Vue.use(Vuex)

export default new Vuex.Store({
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