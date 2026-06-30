import axios from 'axios'
import { useUserStore } from '../store/user'
import { useRouter } from 'vue-router'

const request = axios.create({
  baseURL: '/',   // 因为用了代理，所以写根路径
  timeout: 10000
})

request.interceptors.request.use(config => {
  const store = useUserStore()
  if (store.token) {
    config.headers.Authorization = `Bearer ${store.token}`
  }
  return config
})

request.interceptors.response.use(
  res => res.data,
  err => {
    if (err.response?.status === 401) {
      const router = useRouter()
      const store = useUserStore()
      store.logout()
      router.push('/login')
    }
    return Promise.reject(err)
  }
)

export default request