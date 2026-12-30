import http from './http'

export const realOfficerApi = {
    getStats: () => http.get('/officer/stats').then((r) => r.data),
    getQueue: () => http.get('/officer/complaints').then((r) => r.data),
    getWorkers: () => http.get('/officer/workers').then((r) => r.data),
    assign: ({ id, workerId, priority }) =>
        http.post(`/officer/complaints/${id}/assign`, { workerId, priority }).then((r) => r.data),
    resolve: (id) => http.post(`/officer/complaints/${id}/resolve`).then((r) => r.data),
    sendBack: (id, reason) =>
        http.post(`/officer/complaints/${id}/send-back`, { reason }).then((r) => r.data),
    setAvailability: (id, available) =>
        http.patch(`/officer/workers/${id}`, { available }).then((r) => r.data),
    addWorker: (data) => http.post('/officer/workers', data).then((r) => r.data),
}