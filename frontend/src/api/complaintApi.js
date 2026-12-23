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
}