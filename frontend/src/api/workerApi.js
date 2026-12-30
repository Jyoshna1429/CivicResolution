import http from './http'

export const realWorkerApi = {
    getTasks: () => http.get('/worker/tasks').then((r) => r.data),
    getTask: (id) => http.get(`/worker/tasks/${id}`).then((r) => r.data),
    start: (id) => http.post(`/worker/tasks/${id}/start`).then((r) => r.data),
    submitProof: ({ id, note, before, after }) => {
        const body = new FormData()
        body.append('note', note)
        body.append('before', before)
        body.append('after', after)
        return http.post(`/worker/tasks/${id}/proof`, body).then((r) => r.data)
    },
}