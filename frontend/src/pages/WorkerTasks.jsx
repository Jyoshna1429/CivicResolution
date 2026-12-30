import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Skeleton } from '@mui/material'
import { workerApi } from '../api'
import { ago } from '../utils/time'
import { PriorityBadge, SlaBadge, WorkStatusChip } from '../components/officer/badges'

const OPEN = ['ASSIGNED', 'IN_PROGRESS']
const DONE = ['PROOF_SUBMITTED', 'RESOLVED']

export default function WorkerTasks({ mode }) {
    const [tasks, setTasks] = useState(null)
    const open = mode === 'open'

    useEffect(() => {
        workerApi.getTasks().then(setTasks).catch((err) => {
            console.error(err)
            setTasks([])
        })
    }, [])

    const list = (tasks ?? [])
        .filter((t) => (open ? OPEN : DONE).includes(t.status))
        .sort((a, b) => (open ? a.dueAt - b.dueAt : b.createdAt - a.createdAt))

    return (
        <div className="mx-auto max-w-2xl">
            <h1 className="text-2xl font-bold text-navy-700">{open ? 'My tasks' : 'Completed'}</h1>
            <p className="mb-5 mt-1 text-gray-600">
                {open ? 'Jobs assigned to you. The earliest deadline is first.' : 'Jobs you have finished.'}
            </p>

            {tasks === null ? (
                <Skeleton variant="rounded" height={160} />
            ) : list.length === 0 ? (
                <p className="rounded-xl border border-slate-200 bg-white px-5 py-12 text-center text-sm text-gray-600">
                    {open ? 'No jobs assigned to you right now.' : 'You have not finished any jobs yet.'}
                </p>
            ) : (
                <ul className="m-0 flex list-none flex-col gap-3 p-0">
                    {list.map((t) => (
                        <li key={t.id}>
                            <Link
                                to={`/worker/tasks/${t.id}`}
                                className="block rounded-xl border border-slate-200 bg-white p-4 no-underline hover:border-navy-700"
                            >
                                <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-xs font-semibold text-navy-700">{t.id}</span>
                                    <WorkStatusChip status={t.status} />
                                </div>
                                <div className="text-base font-semibold text-gray-900">{t.title}</div>
                                <div className="mb-2 text-[13px] text-gray-600">{t.location} · assigned {ago(t.createdAt)}</div>
                                <div className="flex flex-wrap items-center gap-2">
                                    <PriorityBadge priority={t.priority} />
                                    {open && <SlaBadge dueAt={t.dueAt} />}
                                    {t.sentBackReason && (
                                        <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-bold text-red-800">Changes requested</span>
                                    )}
                                </div>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}