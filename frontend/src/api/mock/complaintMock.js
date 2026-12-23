const delay = (ms = 400) => new Promise((resolve) => setTimeout(resolve, ms))

const complaints = [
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
}