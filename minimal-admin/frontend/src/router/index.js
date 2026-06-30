import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '../store/user'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login.vue')
  },
  {
    path: '/',
    name: 'Layout',
    component: () => import('../layouts/Layout.vue'),
    children: []  // 动态路由将注入到这里
  },
  // 兜底路由，避免 404
  {
    path: '/:pathMatch(.*)*',
    redirect: '/dashboard'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach(async (to, from, next) => {
  const store = useUserStore()
  const isLoggedIn = !!store.token

  // 1. 登录页特殊处理
  if (to.path === '/login') {
    if (isLoggedIn) {
      next('/dashboard')
    } else {
      next()
    }
    return
  }

  // 2. 未登录跳转登录
  if (!isLoggedIn) {
    next('/login')
    return
  }

  // 3. 已登录但用户信息未加载（页面刷新场景）
  if (!store.userInfo) {
    try {
      await store.getUserInfo()
      await store.getMenus()
      store.generateRoutes() // 动态添加路由
      // 重定向到当前路由，触发重新渲染
      next({ ...to, replace: true })
    } catch (error) {
      // 若获取信息失败（如 token 过期），强制退出
      store.logout()
      next('/login')
    }
  } else {
    // 正常已登录且信息已加载
    next()
  }
})

export default router