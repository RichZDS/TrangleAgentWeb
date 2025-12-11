import http from './http'

// 查询用户列表（带分页、模糊查询 account/nickname）
export const getUsers = (params) => http.get('/user/list', { params })

// 创建用户（使用 POST，对应后端 UserCreate）
export const createUser = (data) => http.post('/user/create', data)

// 更新用户信息（使用 PUT，对应后端 UserUpdate）
export const updateUser = (data) => http.put('/user/update', data)

// 删除用户（使用 DELETE，对应后端 UserDelete）
export const deleteUser = (data) => http.delete('/user/delete', { data })