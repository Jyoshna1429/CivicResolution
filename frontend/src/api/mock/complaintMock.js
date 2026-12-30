import { DEPARTMENT_FOR } from '../../constants/complaint'
import { wardFor } from '../../utils/geo'
import { tasks, workers, addTask, SLA_HOURS } from './workStore'
const delay = (ms = 400) => new Promise((resolve) => setTimeout(resolve, ms))

export const complaints = [
    { id: 'CVC-2026-004218', title: 'Large pothole near bus stand', category: 'Roads', location: 'Sector 5', status: 'IN_PROGRESS', createdAt: '2026-12-18' },
    { id: 'CVC-2026-004172', title: 'Street light not working', category: 'Electricity', location: 'Park Street', status: 'PENDING', createdAt: '2026-12-17' },
    { id: 'CVC-2026-004090', title: 'Garbage not collected for 4 days', category: 'Sanitation', location: 'Station Road', status: 'RESOLVED', createdAt: '2026-12-15' },
    { id: 'CVC-2026-003988', title: 'Water pipe leakage', category: 'Water', location: 'Lake View Colony', status: 'IN_PROGRESS', createdAt: '2026-12-10' },
    { id: 'CVC-2026-003851', title: 'Open drain near school', category: 'Sanitation', location: 'Market Lane', status: 'PENDING', createdAt: '2026-12-08' },
    { id: 'CVC-2026-003790', title: 'Broken footpath tiles', category: 'Roads', location: 'Park Street', status: 'RESOLVED', createdAt: '2026-12-02' },
    { id: 'CVC-2026-003702', title: 'Overflowing public dustbin', category: 'Sanitation', location: 'Market Lane', status: 'RESOLVED', createdAt: '2026-11-28' },
    { id: 'CVC-2026-003655', title: 'Low water pressure', category: 'Water', location: 'Lake View Colony', status: 'PENDING', createdAt: '2026-11-25' },
    { id: 'CVC-2026-003590', title: 'Faded zebra crossing', category: 'Roads', location: 'Sector 5', status: 'IN_PROGRESS', createdAt: '2026-11-20' },
    { id: 'CVC-2026-003511', title: 'Fallen tree branch on road', category: 'Parks', location: 'City Park', status: 'RESOLVED', createdAt: '2026-11-14' },
    { id: 'CVC-2026-003402', title: 'Street light flickering', category: 'Electricity', location: 'Station Road', status: 'RESOLVED', createdAt: '2026-11-06' },
    { id: 'CVC-2026-003377', title: 'Stray dogs near the park', category: 'Public health', location: 'City Park', status: 'PENDING', createdAt: '2026-11-03' },
]

const count = (status) => complaints.filter((c) => c.status === status).length

const steps = [
    ['Complaint submitted', 'Photo and location attached'],
    ['Acknowledged and routed', 'Category and department suggested by AI'],
    ['Assigned to an officer', 'A ward officer has taken it up'],
    ['Work in progress', 'Site inspected, work scheduled'],
    ['Resolved with photo proof', 'The officer uploads a photo of the finished work'],
    ['Your feedback', 'Rate the result, or reopen the complaint'],
]
const currentStep = { PENDING: 1, IN_PROGRESS: 3, RESOLVED: 5 }
const dayMs = 86400000
const notifications = [
    { id: 1, unread: true, title: 'Officer assigned', text: 'Your pothole complaint CVC-2026-004218 is with Public Works, Ward 14.', time: '2 hours ago' },
    { id: 2, unread: true, title: 'Crew dispatched', text: 'Water pipe leakage (CVC-2026-003988): a repair crew is on the way.', time: 'Yesterday' },
    { id: 3, unread: true, title: 'Rate the resolution', text: 'Garbage not collected for 4 days was marked resolved. Tell us how it went.', time: '2 days ago' },
    { id: 4, unread: false, title: 'Complaint received', text: 'Open drain near school (CVC-2026-003851) is waiting for review.', time: '8 Dec' },
]
let nextId = 4400

const categoryRules = [
    { cat: 'Roads', words: ['pothole', 'road', 'crack', 'speed breaker', 'zebra', 'footpath', 'bus stand'] },
    { cat: 'Electricity', words: ['street light', 'streetlight', 'light', 'lamp', 'wire', 'transformer', 'electric'] },
    { cat: 'Sanitation', words: ['garbage', 'waste', 'dustbin', 'trash', 'litter', 'smell'] },
    { cat: 'Water', words: ['water', 'pipe', 'leak', 'tap', 'supply'] },
    { cat: 'Drainage', words: ['drain', 'sewage', 'waterlogging', 'overflow', 'manhole'] },
    { cat: 'Parks', words: ['park', 'tree', 'garden', 'branch'] },
    { cat: 'Traffic', words: ['traffic', 'parking', 'signal', 'jam'] },
]
export const mockComplaintApi = {
    async getMine() {
        await delay()
        return [...complaints].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    },

    async getStats() {
        await delay()
        return {
            total: complaints.length,
            pending: count('PENDING'),
            inProgress: count('IN_PROGRESS'),
            resolved: count('RESOLVED'),
            awaitingFeedback: 2,
        }
    },

    async getTimeline(id) {
        await delay(300)
        const c = complaints.find((x) => x.id === id)
        const current = currentStep[c.status]
        return steps.map(([label, detail], i) => ({
            label,
            detail,
            state: i < current ? 'done' : i === current ? 'current' : 'todo',
            at: i < current
                ? new Date(new Date(c.createdAt).getTime() + i * dayMs)
                    .toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
                : null,
        }))
    },
    async getNearby({ lat, lng }) {
        await delay()
        return nearby.map(([dLat, dLng, status, title, category], i) => ({
            id: `CVC-2026-00${4300 + i}`,
            title,
            category,
            status,
            lat: lat + dLat,
            lng: lng + dLng,
        }))
    },
    async getNotifications() {
        await delay()
        return notifications
    },

    async getFeedbackPending() {
        await delay()
        return {
            id: 'CVC-2026-004090',
            title: 'Garbage not collected for 4 days',
            resolvedAt: '2026-12-17',
            proofPhotoUrl: null, // the real API returns the officer's after-work photo URL
        }
    },

    async submitFeedback() {
        await delay(300)
        return { ok: true }
    },
    async suggest({ description }) {
        await delay(500)
        const text = description.toLowerCase()
        let best = { cat: 'Other', hits: 0 }
        for (const r of categoryRules) {
            const hits = r.words.filter((w) => text.includes(w)).length
            if (hits > best.hits) best = { cat: r.cat, hits }
        }
        const high = /school|hospital|accident|child|urgent|danger|open manhole|fire/.test(text)
        const low = /faded|paint|minor|small|cosmetic/.test(text)
        return {
            category: best.cat,
            department: DEPARTMENT_FOR[best.cat],
            confidence: best.hits ? Math.min(0.97, 0.7 + best.hits * 0.08) : 0.4,
            priority: high ? 'HIGH' : low ? 'LOW' : 'MEDIUM',
            priorityReason: high
                ? 'Mentions a safety risk, a school or a hospital'
                : low ? 'Looks like a minor or cosmetic issue' : 'No urgent risk mentioned',
        }
    },

    async findSimilar({ description }) {
        await delay(400)
        const text = description.toLowerCase()
        if (/pothole|bus stand/.test(text)) {
            return [{ id: 'CVC-2026-004218', title: 'Large pothole near bus stand', status: 'IN_PROGRESS', distanceM: 120 }]
        }
        if (/street ?light/.test(text)) {
            return [{ id: 'CVC-2026-004172', title: 'Street light not working', status: 'PENDING', distanceM: 85 }]
        }
        return []
    },

    async create(data) {
        await delay(700)
        const id = `CVC-2026-00${nextId++}`
        const text = data.description.trim()
        const ward = wardFor({ lat: data.lat, lng: data.lng })
        const location = `${data.lat.toFixed(4)}, ${data.lng.toFixed(4)}`
        const title = text.length > 60 ? text.slice(0, 60) + '…' : text

        complaints.unshift({
            id,
            title,
            description: text,
            category: data.category,
            priority: data.priority,
            location,
            ward,
            status: 'PENDING',
            createdAt: new Date().toISOString().slice(0, 10),
        })

        addTask({
            id, title, description: text, category: data.category, department: data.department,
            ward, location, lat: data.lat, lng: data.lng, priority: data.priority,
        })
        return { id }
    },

    async addSupport() {
        await delay(300)
        return { ok: true }
    },
    async rate(id, { rating, comment }) {
        await delay(500)
        const c = complaints.find((x) => x.id === id)
        if (!c) throw new Error('NOT_FOUND')
        const task = tasks.find((t) => t.id === id)

        if (rating === 'NOT_SATISFIED') {
            if (task) {
                task.status = 'NEW'
                task.assignedTo = null
                task.proof = null
                task.reopened = true
                task.reopenReason = comment
                task.priority = 'HIGH'
                task.dueAt = Date.now() + SLA_HOURS.HIGH * 3.6e6
            }
            c.status = 'PENDING'
            c.reopened = true
            c.rating = null
            return { reopened: true }
        }

        c.rating = { value: rating, comment }
        return { reopened: false }
    },
    async getById(id) {
        await delay(400)
        const c = complaints.find((x) => x.id.toLowerCase() === String(id).toLowerCase())
        if (!c) throw new Error('NOT_FOUND')

        const task = tasks.find((t) => t.id === c.id)
        const department = DEPARTMENT_FOR[c.category] ?? 'Public Works'
        const stages = [
            { label: 'Complaint submitted', detail: `Received with ID ${c.id}` },
            { label: 'Routed to department', detail: `Sent to ${department}` },
            { label: 'Officer assigned', detail: 'An officer has taken up your complaint' },
            { label: 'Work in progress', detail: task?.status === 'PROOF_SUBMITTED' ? 'Work is done and is being checked' : 'The field team is working on the issue' },
            { label: 'Resolved', detail: 'The issue has been fixed' },
        ]
        const doneCount = task
            ? { NEW: 2, ASSIGNED: 3, IN_PROGRESS: 3, PROOF_SUBMITTED: 3, RESOLVED: 5 }[task.status]
            : { PENDING: 2, IN_PROGRESS: 3, RESOLVED: 5 }[c.status] ?? 2
        const timeline = stages.map((s, i) => ({
            ...s,
            state: i < doneCount ? 'done' : i === doneCount ? 'current' : 'todo',
            at: i < doneCount ? c.createdAt : null,
        }))

        const workerName = workers.find((w) => w.id === task?.assignedTo)?.name
        return {
            ...c,
            description: c.description ?? c.title,
            department,
            priority: c.priority ?? 'MEDIUM',
            supporters: task?.supporters ?? 3,
            officer: workerName ?? (c.status === 'PENDING' ? null : 'Officer R. Sharma'),
            ward: c.ward ?? 'Ward 3 (South East)',
            proof: task?.status === 'RESOLVED' ? task.proof : null,
            rating: c.rating ?? null,
            reopened: Boolean(c.reopened),
            timeline,
        }
    },

    async sendReminder() {
        await delay(400)
        return { ok: true }
    },
}