import { Skeleton } from '@mui/material'
import { Link } from 'react-router-dom'
import StatusChip from './StatusChip'

const fmt = (d) =>
    new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })

export default function ComplaintsTable({ complaints, total, selectedId, onSelect }) {
    return (
        <section className="min-w-0 flex-[999_1_560px] overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="flex items-center justify-between px-5 pb-3.5 pt-[18px]">
                <h2 className="text-lg font-bold text-navy-700">Recent complaints</h2>
                <Link to="/complaints" className="text-sm font-semibold text-navy-700 underline">
                    View all {total}
                </Link>
            </div>

            {complaints === null ? (
                <div className="flex flex-col gap-3 p-5">
                    {[1, 2, 3, 4].map((i) => <Skeleton key={i} variant="rounded" height={44} />)}
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[640px] border-separate border-spacing-0 text-sm">
                        <thead>
                        <tr className="bg-[#EEF2F9] text-left text-xs font-bold text-slate-700">
                            <th scope="col" className="px-3.5 py-2.5">Complaint ID</th>
                            <th scope="col" className="px-3.5 py-2.5">Complaint</th>
                            <th scope="col" className="px-3.5 py-2.5">Category</th>
                            <th scope="col" className="px-3.5 py-2.5">Date</th>
                            <th scope="col" className="px-3.5 py-2.5">Status</th>
                            <th scope="col" className="px-3.5 py-2.5">Action</th>
                        </tr>
                        </thead>
                        <tbody>
                        {complaints.map((c) => (
                            <tr key={c.id} className={c.id === selectedId ? 'bg-navy-50' : ''}>
                                <th scope="row" className="whitespace-nowrap border-t border-slate-100 px-3.5 py-3 text-left text-[13px] font-semibold text-navy-700">
                                    {c.id}
                                </th>
                                <td className="border-t border-slate-100 px-3.5 py-3">{c.title}</td>
                                <td className="border-t border-slate-100 px-3.5 py-3">{c.category}</td>
                                <td className="whitespace-nowrap border-t border-slate-100 px-3.5 py-3">{fmt(c.createdAt)}</td>
                                <td className="border-t border-slate-100 px-3.5 py-3"><StatusChip status={c.status} /></td>
                                <td className="border-t border-slate-100 px-3.5 py-3">
                                    <button
                                        type="button"
                                        onClick={() => onSelect(c.id)}
                                        aria-pressed={c.id === selectedId}
                                        className="min-h-9 cursor-pointer whitespace-nowrap rounded-lg border-[1.5px] border-navy-700 bg-white px-3 text-[13px] font-semibold text-navy-700 hover:bg-navy-50"
                                    >
                                        View details
                                    </button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    )
}