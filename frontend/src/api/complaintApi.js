import http from './http'

export const realComplaintApi = {
    getMine: () => http.get('/complaints/my').then((res) => res.data),
    getStats: () => http.get('/complaints/stats').then((res) => res.data),
    getTimeline: (id) => http.get(`/complaints/${id}/timeline`).then((res) => res.data),
    getNearby: ({ lat, lng, radiusKm = 2 }) =>
        http.get('/complaints/nearby', { params: { lat, lng, radiusKm } }).then((res) => res.data),
    getNotifications: () => http.get('/notifications').then((res) => res.data),
    getFeedbackPending: () => http.get('/complaints/feedback-pending').then((res) => res.data),
    submitFeedback: (id, rating) =>
        http.post(`/complaints/${id}/feedback`, { rating }).then((res) => res.data),
    suggest: (data) => http.post('/ai/suggest', data).then((res) => res.data),
    findSimilar: (data) => http.post('/complaints/similar', data).then((res) => res.data),
    addSupport: (id) => http.post(`/complaints/${id}/support`).then((res) => res.data),
    create: (data) => {
        const body = new FormData()
        ;['description', 'category', 'department', 'priority', 'lat', 'lng'].forEach((k) => body.append(k, data[k]))
        if (data.photo) body.append('photo', data.photo)
        return http.post('/complaints', body).then((res) => res.data)
    },
    getById: (id) => http.get(`/complaints/${id}`).then((res) => res.data),
    sendReminder: (id) => http.post(`/complaints/${id}/reminder`).then((res) => res.data),
    rate: (id, data) => http.post(`/complaints/${id}/rating`, data).then((res) => res.data),
}