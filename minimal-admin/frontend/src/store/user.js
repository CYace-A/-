import { defineStore } from 'pinia'
import { loginApi, getUserInfoApi, getMenusApi } from '../api/auth'
import router from '../router'

export const useUserStore = defineStore('user', {
  state: () => ({
    token: localStorage.getItem('token') || '',
    userInfo: null,
    menus: []
  }),
  actions: {
    async login(credentials) {
      const res = await loginApi(credentials)
      this.token = res.access_token
      localStorage.setItem('token', res.access_token)
      await this.getUserInfo()
      await this.getMenus()
      this.generateRoutes()
      router.push('/dashboard')
    },

    async getUserInfo() {
      const info = await getUserInfoApi()
      this.userInfo = info
    },

    async getMenus() {
      const menus = await getMenusApi()
      this.menus = menus
    },

    generateRoutes() {
      // 1. 移除之前添加的所有动态路由（以 'dynamic_' 开头的）
      const existingRoutes = router.getRoutes()
      existingRoutes.forEach(r => {
        if (r.name && r.name.startsWith('dynamic_')) {
          router.removeRoute(r.name)
        }
      })

      // 2. 递归构建路由树
      const buildRoutes = (menus) => {
        return menus.map(menu => {
          const route = {
            path: menu.path,
            name: 'dynamic_' + menu.path.replace(/\//g, '_'),
            component: menu.component ? () => import(`../views/${menu.component}.vue`) : null,
            meta: menu.meta || {},
            children: menu.children ? buildRoutes(menu.children) : []
          }
          return route
        })
      }

      const dynamicRoutes = buildRoutes(this.menus)

      // 3. 将动态路由添加到 Layout 的 children 中
      dynamicRoutes.forEach(route => {
        router.addRoute('Layout', route)
      })
    },

    logout() {
      this.token = ''
      localStorage.removeItem('token')
      this.userInfo = null
      this.menus = []

      // 清除动态路由
      const routes = router.getRoutes()
      routes.forEach(r => {
        if (r.name && r.name.startsWith('dynamic_')) {
          router.removeRoute(r.name)
        }
      })

      router.push('/login')
    }
  }
})