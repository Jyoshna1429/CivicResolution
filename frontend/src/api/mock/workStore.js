import { DEFAULT_CENTER } from '../../config'
import { hoursAgo } from '../../utils/time'

export const SLA_HOURS = { HIGH: 24, MEDIUM: 72, LOW: 120 }

export const workers = [
    { id: 'staff-2', name: 'Anil Das', phone: '98000 10002', ward: 'Ward 1 (North East)', available: true },
    { id: 'w-2', name: 'Bikash Rout', phone: '98000 10003', ward: 'Ward 1 (North East)', available: true },
    { id: 'w-3', name: 'Sunita Behera', phone: '98000 10004', ward: 'Ward 1 (North East)', available: true },
    { id: 'w-4', name: 'Prakash Jena', phone: '98000 10005', ward: 'Ward 1 (North East)', available: false },
]
const [LAT, LNG] = DEFAULT_CENTER

function make(n, title, description, category, priority, status, hours, assignedTo, supporters, aiConfidence, extra = {}) {
    const createdAt = hoursAgo(hours)
    return {
        id: `CVC-2026-00${n}`,
        title,
        description,
        category,
        department: 'Public Works',
        ward: 'Ward 1 (North East)',
        location: `Near sector ${n % 9 + 1}`,
        lat: LAT + ((n % 7) - 3) * 0.002,
        lng: LNG + ((n % 5) - 2) * 0.002,
        priority,
        status,
        createdAt,
        dueAt: createdAt + SLA_HOURS[priority] * 3.6e6,
        supporters,
        ai: { category, confidence: aiConfidence, priority },
        assignedTo,
        proof: null,
        ...extra,
    }
}

export const tasks = [
    make(4301, 'Large pothole near bus stand', 'Deep pothole at the bus stand entrance. Two-wheelers are swerving into traffic.', 'Roads', 'HIGH', 'NEW', 3, null, 5, 0.94),
    make(4302, 'Cracked footpath outside school gate', 'Footpath slabs are broken right outside the school gate. Children trip on them.', 'Roads', 'HIGH', 'NEW', 5, null, 2, 0.88),
    make(4303, 'Road caved in after water leak', 'A section of the road sank after a pipe leak was repaired.', 'Roads', 'MEDIUM', 'NEW', 20, null, 1, 0.81),
    make(4288, 'Missing speed breaker near market', 'The speed breaker was removed during digging and not restored.', 'Roads', 'MEDIUM', 'ASSIGNED', 30, 'staff-2', 3, 0.77),
    make(4279, 'Pothole on service road', 'Several potholes along the service road behind the mall.', 'Roads', 'MEDIUM', 'IN_PROGRESS', 50, 'staff-2', 4, 0.9),
    make(4270, 'Broken divider on main road', 'A part of the road divider is broken and sticking into the lane.', 'Roads', 'LOW', 'IN_PROGRESS', 90, 'w-2', 1, 0.72),
    make(4262, 'Waterlogged road junction', 'The junction is flooded after light rain because the road level is low.', 'Roads', 'HIGH', 'PROOF_SUBMITTED', 40, 'w-3', 6, 0.85, {
        proof: { note: 'Filled and levelled the low patch, drainage cleared.', photos: [], at: hoursAgo(2) },
    }),
    make(4250, 'Faded zebra crossing', 'The zebra crossing near the hospital is almost invisible.', 'Roads', 'LOW', 'PROOF_SUBMITTED', 100, 'w-4', 2, 0.7, {
        proof: { note: 'Repainted the crossing.', photos: [], at: hoursAgo(5) },
    }),
    make(4190, 'Pothole outside temple gate', 'Pothole filled with water, hard to see at night.', 'Roads', 'HIGH', 'ASSIGNED', 30, 'w-3', 4, 0.92),
    make(4211, 'Pothole near the old post office', 'Small pothole on the corner.', 'Roads', 'MEDIUM', 'RESOLVED', 120, 'w-2', 1, 0.8),
]
export function addTask(f) {
    const createdAt = Date.now()
    tasks.unshift({
        id: f.id,
        title: f.title,
        description: f.description,
        category: f.category,
        department: f.department,
        ward: f.ward,
        location: f.location,
        lat: f.lat,
        lng: f.lng,
        priority: f.priority,
        status: 'NEW',
        createdAt,
        dueAt: createdAt + SLA_HOURS[f.priority] * 3.6e6,
        supporters: 1,
        ai: { category: f.category, confidence: 0.9, priority: f.priority },
        assignedTo: null,
        proof: null,
    })
}