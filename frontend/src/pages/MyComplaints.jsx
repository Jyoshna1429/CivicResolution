import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Skeleton } from '@mui/material'
import { complaintApi } from '../api'
import StatusChip from '../components/StatusChip'

const FILTERS = [
    { value: 'ALL', label: 'All' },
    { value: 'PENDING', label: 'Pending' },
    { value: 'IN_PROGRESS', label: 'In progress' },
    { value: 'RESOLVED', label: 'Resolved' },
]

export default function MyComplaints() {
    const [items, setItems] = useState(null)
    const [status, setStatus] = useState('ALL')
    const [query, setQuery] = useState('')

    useEffect(() => {
        complaintApi.getMine().then(setItems).catch((err) => {
            console.error(err)
            setItems([])
        })
    }, [])

    const counts = useMemo(() => {
        const c = { ALL: items?.length ?? 0, PENDING: 0, IN_PROGRESS: 0, RESOLVED: 0 }
        items?.forEach((i) => { c[i.status] = (c[i.status] ?? 0) + 1 })
        return c
    }, [items])

    const visible = useMemo(() => {
        const q = query.trim().toLowerCase()
        return (items ?? []).filter(
            (i) =>
                (status === 'ALL' || i.status === status) &&
                (!q || [i.id, i.title, i.category, i.location].some((f) => f?.toLowerCase().includes(q)))
        )
    }, [items, status, query])

    return (
        <div className="mx-auto max-w-6xl">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-bold text-navy-700">My complaints</h1>
                    <p className="mt-1 text-gray-600">Every complaint you have filed, with its latest status.</p>
                </div>
                <Link
                    to="/complaints/new"
                    className="inline-flex min-h-11 items-center rounded-[10px] bg-saffron-500 px-5 text-[15px] font-bold text-navy-700 no-underline"
                >
                    Report a problem
                </Link>
            </div>

            <div className="mb-4 flex flex-wrap items-center gap-3">
                <div className="min-w-[240px] flex-1">
                    <label htmlFor="search" className="sr-only">Search your complaints</label>
                    <input
                        id="search"
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search by ID, title, category or place"
                        className="h-11 w-full rounded-lg border-[1.5px] border-slate-400 bg-white px-3.5 text-sm"
                    />
                </div>
                <div role="group" aria-label="Filter by status" className="flex flex-wrap gap-2">
                    {FILTERS.map((f) => (
                        <button
                            key={f.value}
                            type="button"
                            aria-pressed={status === f.value}
                            onClick={() => setStatus(f.value)}
                            className={`min-h-10 cursor-pointer rounded-full border-[1.5px] border-navy-700 px-4 text-[13px] font-semibold ${
                                status === f.value ? 'bg-navy-700 text-white' : 'bg-white text-navy-700'
                            }`}
                        >
                            {f.label} ({counts[f.value] ?? 0})
                        </button>
                    ))}
                </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                {items === null ? (
                    <div className="p-5"><Skeleton variant="rounded" height={220} /></div>
                ) : visible.length === 0 ? (
                    <div className="px-5 py-12 text-center">
                        <p className="text-base font-semibold text-gray-800">No complaints found</p>
                        <p className="mt-1 text-sm text-gray-600">
                            {items.length === 0 ? 'You have not filed any complaints yet.' : 'Try a different search or filter.'}
                        </p>
                    </div>
                ) : (
                    <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                        <thead>
                        <tr className="bg-navy-50 text-[13px] text-slate-700">
                            <th scope="col" className="px-4 py-3 font-semibold">ID</th>
                            <th scope="col" className="px-4 py-3 font-semibold">Complaint</th>
                            <th scope="col" className="px-4 py-3 font-semibold">Category</th>
                            <th scope="col" className="px-4 py-3 font-semibold">Date</th>
                            <th scope="col" className="px-4 py-3 font-semibold">Status</th>
                            <th scope="col" className="px-4 py-3"><span className="sr-only">Actions</span></th>
                        </tr>
                        </thead>
                        <tbody>
                        {visible.map((c) => (
                            <tr key={c.id} className="border-t border-slate-200">
                                <td className="whitespace-nowrap px-4 py-3 font-semibold text-navy-700">{c.id}</td>
                                <td className="px-4 py-3">
                                    <div className="font-medium text-gray-900">{c.title}</div>
                                    <div className="text-xs text-gray-600">{c.location}</div>
                                </td>
                                <td className="px-4 py-3">{c.category}</td>
                                <td className="whitespace-nowrap px-4 py-3">{c.createdAt}</td>
                                <td className="px-4 py-3"><StatusChip status={c.status} /></td>
                                <td className="px-4 py-3 text-right">
                                    <Link
                                        to={`/complaints/${c.id}`}
                                        className="whitespace-nowrap font-semibold text-navy-700 underline"
                                    >
                                        View details
                                    </Link>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                )}
            </div>
            <p className="mt-2 text-[13px] text-gray-600" aria-live="polite">
                {items !== null && `Showing ${visible.length} of ${items.length}`}
            </p>
        </div>
    )
}