const H = 3.6e6

export const hoursAgo = (h) => Date.now() - h * H

export function ago(ts) {
    const h = Math.floor((Date.now() - ts) / H)
    if (h < 1) return 'just now'
    return h < 24 ? `${h}h ago` : `${Math.floor(h / 24)}d ago`
}

// How long until the deadline, or how late it is
export function timeLeft(dueAt) {
    const diff = dueAt - Date.now()
    const hours = Math.floor(Math.abs(diff) / H)
    const text = hours >= 24 ? `${Math.floor(hours / 24)}d ${hours % 24}h` : `${hours}h`
    if (diff < 0) return { label: `Overdue by ${text}`, tone: 'late' }
    return { label: `${text} left`, tone: hours < 12 ? 'soon' : 'ok' }
}