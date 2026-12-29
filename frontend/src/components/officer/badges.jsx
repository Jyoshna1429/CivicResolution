import { timeLeft } from '../../utils/time'

const pill = 'inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-bold'

const PRIORITY = {
    HIGH: ['bg-red-100 text-red-800', 'High'],
    MEDIUM: ['bg-amber-100 text-amber-800', 'Medium'],
    LOW: ['bg-slate-200 text-gray-800', 'Low'],
}

export function PriorityBadge({ priority }) {
    const [cls, text] = PRIORITY[priority] ?? PRIORITY.MEDIUM
    return <span className={`${pill} ${cls}`}>{text}</span>
}

const WORK_STATUS = {
    NEW: ['bg-amber-100 text-amber-800', 'New'],
    ASSIGNED: ['bg-blue-100 text-blue-800', 'Assigned'],
    IN_PROGRESS: ['bg-blue-100 text-blue-800', 'In progress'],
    PROOF_SUBMITTED: ['bg-teal-100 text-teal-900', 'To verify'],
    RESOLVED: ['bg-green-100 text-green-800', 'Resolved'],
}

export function WorkStatusChip({ status }) {
    const [cls, text] = WORK_STATUS[status] ?? WORK_STATUS.NEW
    return <span className={`${pill} ${cls}`}>{text}</span>
}

const TONE = {
    late: 'bg-red-100 text-red-800',
    soon: 'bg-amber-100 text-amber-800',
    ok: 'bg-slate-100 text-gray-800',
}

export function SlaBadge({ dueAt }) {
    const { label, tone } = timeLeft(dueAt)
    return <span className={`${pill} ${TONE[tone]}`}>{label}</span>
}