import { tasks, workers, SLA_HOURS } from './workStore'

const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms))
const ACTIVE = ['ASSIGNED', 'IN_PROGRESS']

const find = (id) => {
    const t = tasks.find((x) => x.id === id)
    if (!t) throw { response: { status: 404, data: { message: 'Complaint not found' } } }
    return t
}

export const mockOfficerApi = {
    async getStats() {
        await delay(300)
        const now = Date.now()
        return {
            unassigned: tasks.filter((t) => t.status === 'NEW').length,
            active: tasks.filter((t) => ACTIVE.includes(t.status)).length,
            toVerify: tasks.filter((t) => t.status === 'PROOF_SUBMITTED').length,
            overdue: tasks.filter((t) => t.status !== 'RESOLVED' && t.dueAt < now).length,
        }
    },

    async getQueue() {
        await delay()
        return tasks.map((t) => ({ ...t }))
    },

    async getWorkers() {
        await delay(200)
        return workers.map((w) => ({
            ...w,
            activeTasks: tasks.filter((t) => t.assignedTo === w.id && ACTIVE.includes(t.status)).length,
        }))
    },

    async assign({ id, workerId, priority }) {
        await delay(500)
        const t = find(id)
        t.assignedTo = workerId
        t.priority = priority
        t.dueAt = t.createdAt + SLA_HOURS[priority] * 3.6e6
        t.status = 'ASSIGNED'
        return { ok: true }
    },

    async resolve(id) {
        await delay(500)
        const t = find(id)
        t.status = 'RESOLVED'
        t.resolvedAt = Date.now()
        return { ok: true }
    },

    async sendBack(id, reason) {
        await delay(500)
        const t = find(id)
        t.status = 'IN_PROGRESS'
        t.sentBackReason = reason
        t.proof = null
        return { ok: true }
    },
}