import { createRouter, createWebHistory } from 'vue-router'
import Landing from '../views/Landing.vue'
import MyGames from '../views/MyGames.vue'
import News from '../views/News.vue'
import Profile from '../views/Profile.vue'

const routes = [
  { path: '/', component: Landing },
  { path: '/games', component: MyGames },
  { path: '/news', component: News },
  { path: '/profile', component: Profile },
]

export default createRouter({
  history: createWebHistory(),
  routes
})
