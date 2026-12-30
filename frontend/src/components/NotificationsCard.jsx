
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Skeleton } from '@mui/material'
import {
    Bell,
    CheckCheck,
    ArrowRight
} from 'lucide-react'
import { complaintApi } from '../api'

export default function NotificationsCard() {
    const [items, setItems] = useState(null)
    const [error, setError] = useState(false)

    useEffect(() => {
        let active = true

        complaintApi.getNotifications()
            .then(data => {
                if (active) setItems(data)
            })
            .catch(() => {
                if (active) {
                    setError(true)
                    setItems([])
                }
            })

        return () => {
            active = false
        }
    }, [])

    const unreadCount = items?.filter(n => n.unread).length || 0

    return (
        <section className="rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">

            {/* Header */}
            <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-4">

                <div className="flex items-center gap-2">
                    <Bell size={19} className="text-navy-700" />

                    <h2 className="text-lg font-bold text-navy-700">
                        Notifications
                    </h2>

                    {unreadCount > 0 && (
                        <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-semibold text-blue-800">
                            {unreadCount} new
                        </span>
                    )}
                </div>

                <Link
                    to="/notifications"
                    className="text-sm font-semibold text-navy-700 underline underline-offset-4 hover:text-blue-600"
                >
                    View all
                </Link>
            </div>

            {/* Loading */}
            {items === null && (
                <div className="flex flex-col gap-4 pt-2">
                    {[1, 2, 3, 4].map(i => (
                        <Skeleton
                            key={i}
                            variant="rounded"
                            height={55}
                        />
                    ))}
                </div>
            )}

            {/* Error */}
            {error && (
                <div className="py-6 text-center text-sm text-red-600">
                    Unable to load notifications. Please try again.
                </div>
            )}

            {/* Notification List */}
            {items !== null && !error && (
                <ul className="m-0 list-none p-0">

                    {items.slice(0, 4).map(n => (
                        <li
                            key={n.id}
                            className="group flex gap-3 border-b border-slate-100 py-4 last:border-b-0"
                        >

                            {/* Unread indicator */}
                            <span
                                aria-label={n.unread ? 'Unread' : 'Read'}
                                className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full border-2 border-navy-700 ${
                                    n.unread
                                        ? 'bg-navy-700'
                                        : 'bg-white'
                                }`}
                            />

                            {/* Notification content */}
                            <div className="min-w-0 flex-1">

                                <div className="flex items-center justify-between gap-2">
                                    <h3 className="text-sm font-semibold text-gray-900">
                                        {n.unread && (
                                            <span className="sr-only">
                                                Unread:
                                            </span>
                                        )}
                                        {n.title}
                                    </h3>

                                    {n.unread && (
                                        <span className="text-xs font-medium text-blue-700">
                                            New
                                        </span>
                                    )}
                                </div>

                                <p className="mt-0.5 text-[13px] leading-relaxed text-gray-600">
                                    {n.text}
                                </p>

                                <p className="mt-1 text-xs text-gray-500">
                                    {n.time}
                                </p>

                            </div>

                            <ArrowRight
                                size={16}
                                className="mt-2 shrink-0 text-gray-300 opacity-0 transition group-hover:opacity-100"
                            />

                        </li>
                    ))}

                    {/* Empty state */}
                    {items.length === 0 && (
                        <li className="py-10 text-center">
                            <Bell
                                size={30}
                                className="mx-auto mb-2 text-gray-400"
                            />
                            <p className="text-sm font-semibold text-gray-700">
                                No notifications yet
                            </p>
                            <p className="mt-1 text-xs text-gray-500">
                                Updates on your complaints will appear here.
                            </p>
                        </li>
                    )}

                </ul>
            )}

            {/* Footer */}
            {items?.length > 4 && (
                <Link
                    to="/notifications"
                    className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-slate-50 py-2.5 text-sm font-semibold text-navy-700 hover:bg-slate-100"
                >
                    View all notifications
                    <ArrowRight size={16} />
                </Link>
            )}

        </section>
    )
}
