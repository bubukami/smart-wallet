// src/router/index.js
import { createRouter, createWebHashHistory } from 'vue-router'

// 导入页面组件
import Login from '../views/login.vue'
import Register from '../views/register.vue'
import Home from '../views/home.vue'
import Record from '../views/Record.vue'
import Statistics from '../views/Statistics.vue'  // 修正了拼写错误

const routes = [
  {
    path: '/',
    name: 'Login',
    component: Login,
    meta: { title: '登录 - SmartWallet' }
  },
  {
    path: '/register',
    name: 'Register',
    component: Register,
    meta: { title: '注册 - SmartWallet' }
  },
  {
    path: '/home',
    name: 'Home',
    component: Home,
    meta: { 
      title: '首页 - SmartWallet',
      requiresAuth: true  // 需要登录才能访问
    }
  },
  {
    path: '/record',
    name: 'Record',
    component: Record,
    meta: { 
      title: '记账 - SmartWallet',
      requiresAuth: true  // 需要登录才能访问
    }
  },
  {
    path: '/statistics',  // 确保这个路由在数组中
    name: 'Statistics',  // 修正：使用冒号而不是分号
    component: Statistics,  // 修正：使用冒号而不是分号
    meta: {  // 修正：使用冒号而不是分号
      title: '统计分析 - SmartWallet',
      requiresAuth: true  // 修正：使用冒号而不是分号
    }
  },
  {
    path: '/:pathMatch(.*)*',  // 404页面
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
})

// 全局路由守卫 - 登录验证
router.beforeEach((to, from, next) => {
  // 设置页面标题
  if (to.meta.title) {
    document.title = to.meta.title
  }

  // 检查是否需要认证
  if (to.matched.some(record => record.meta.requiresAuth)) {
    // 检查用户是否已登录
    const token = localStorage.getItem('smartWallet_token')
    const user = localStorage.getItem('smartWallet_user')
    
    if (!token || !user) {
      // 未登录，重定向到登录页，并携带重定向地址
      next({
        path: '/',
        query: { redirect: to.fullPath }
      })
    } else {
      next()  // 已登录，放行
    }
  } else {
    next()  // 不需要认证的路由直接放行
  }
})

// 全局后置守卫 - 可以在这里进行页面访问统计等
router.afterEach((to, from) => {
  // 可以添加页面访问统计等
})

export default router