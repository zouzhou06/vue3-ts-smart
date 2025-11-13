import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  
   {
    path:'/',
    name:'main',
    component:()=>import('@/views/Main.vue'),
    redirect:'/login',
    children:[]
  },
   {
    path:'/login',
    name:'login',
    component:()=>import('@/views/Login.vue')
  },

 
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
