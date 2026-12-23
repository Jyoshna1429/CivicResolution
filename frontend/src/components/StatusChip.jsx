const styles = {
    PENDING: { label: 'Pending', cls: 'bg-amber-100 text-amber-800' },
    IN_PROGRESS: { label: 'In progress', cls: 'bg-blue-100 text-blue-800' },
    RESOLVED: { label: 'Resolved', cls: 'bg-green-100 text-green-800' },
    REJECTED: { label: 'Rejected', cls: 'bg-red-100 text-red-800' },
}

export default function StatusChip({ status }) {
    const s = styles[status]
    return (
        <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ${s.cls}`}>
      {s.label}
    </span>
    )
}