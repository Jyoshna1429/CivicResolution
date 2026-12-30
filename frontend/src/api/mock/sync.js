import { complaints } from './complaintMock'

const CITIZEN_STATUS = {
    NEW: 'PENDING',
    ASSIGNED: 'IN_PROGRESS',
    IN_PROGRESS: 'IN_PROGRESS',
    PROOF_SUBMITTED: 'IN_PROGRESS',
    RESOLVED: 'RESOLVED',
}

export function syncCitizen(task) {
    const c = complaints.find((x) => x.id === task.id)
    if (c) c.status = CITIZEN_STATUS[task.status]
}