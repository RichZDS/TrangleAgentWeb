import http from './http'

export const getRooms = (params) => http.get('/room/list', { params })
export const createRoom = (data) => http.post('/room/create', data)
export const joinRoom = (data) => http.post('/room/join', data)
export const getRoomDetail = (params) => http.get('/room/view', { params })
