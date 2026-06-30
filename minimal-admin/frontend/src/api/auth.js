import request from './request'

export const loginApi = (data) => request.post('/api/auth/login', data)
export const getUserInfoApi = () => request.get('/api/user/info')
export const getMenusApi = () => request.get('/api/user/menus')