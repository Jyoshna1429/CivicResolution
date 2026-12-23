import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Skeleton } from '@mui/material'
import { complaintApi } from '../api'

export default function NotificationsCard() {
    const [items, setItems] = useState(null)

    useEffect(() => {
        complaintApi.getNotifications().then(setItems)
    }, [])

    return (
        <section className="rounded-xl border border-slate-200 bg-white px-5 py-[18px]">
            <div className="mb-2 flex items-center justify-between">
                <h2 className="text-lg font-bold text-navy-700">Notifications</h2>
                <Link to="/notifications" className="text-sm font-semibold text-navy-700 underline">View all</Link>
            </div>

            {items === null ? (
                <div className="flex flex-col gap-3 pt-2">
                    {[1, 2, 3].map((i) => <Skeleton key={i} variant="rounded" height={48} />)}
                </div>
            ) : (
                <ul className="m-0 list-none p-0">
                    {items.map((n) => (
                        <li key={n.id} className="flex gap-3 border-t border-slate-100 py-3">
              <span
                  aria-hidden="true"
                  className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full border-2 border-navy-700 ${n.unread ? 'bg-navy-700' : 'bg-white'}`}
              />
                            <div>
                                <div className="text-sm font-semibold text-gray-800">
                                    {n.unread && <span className="sr-only">Unread: </span>}{n.title}
                                </div>
                                <div className="text-[13px] leading-snug text-gray-600">{n.text}</div>
                                <div className="mt-0.5 text-xs text-gray-600">{n.time}</div>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    )
}