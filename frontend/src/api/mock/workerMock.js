import { tasks } from './workStore'
import { syncCitizen } from './sync'

const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms))
const me = () => JSON.parse(localStorage.getItem('user') || 'null')?.id

const mine = (id) => {
    const t = tasks.find((x) => x.id === id && x.assignedTo === me())
    if (!t) throw { response: { status: 404, data: { message: 'Task not found' } } }
    return t
}

export const mockWorkerApi = {
    async getTasks() {
        await delay()
        return tasks.filter((t) => t.assignedTo === me()).map((t) => ({ ...t }))
    },

    async getTask(id) {
        await delay(300)
        return { ...mine(id) }
    },

    async start(id) {
        await delay(400)
        const t = mine(id)
        t.status = 'IN_PROGRESS'
        syncCitizen(t)
        return { ok: true }
    },

    async submitProof({ id, note, before, after }) {
        await delay(700)
        const t = mine(id)
        t.proof = {
            note,
            photos: [
                { src: URL.createObjectURL(before), label: 'Before' },
                { src: URL.createObjectURL(after), label: 'After' },
            ],
            at: Date.now(),
        }
        t.status = 'PROOF_SUBMITTED'
        t.sentBackReason = null
        syncCitizen(t)
        return { ok: true }
    },
}