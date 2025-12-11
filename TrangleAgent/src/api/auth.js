import http from './http'

export const login = (data) => http.post('/login', data)
export const register = (data) => http.post('/register', data)
export const loginByEmail = (data) => http.post('/login/email', data)
export const registerByEmail = (data) => http.post('/register/email', data)
export const sendEmailCode = (data) => http.post('/email/send-code', data)

