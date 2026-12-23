import http from './http'

export const realAuthApi = {
    login: (data) => http.post('/auth/login', data).then((res) => res.data),
    register: (data) => http.post('/auth/register', data).then((res) => res.data),
}