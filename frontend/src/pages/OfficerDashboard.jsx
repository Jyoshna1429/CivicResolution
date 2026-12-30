import { useCallback, useEffect, useMemo, useState } from 'react'
import { Skeleton } from '@mui/material'
import { officerApi } from '../api'
import { useAuth } from '../context/AuthContext'
import { ago } from '../utils/time'
import { PriorityBadge, SlaBadge, WorkStatusChip } from '../components/officer/badges'
import AssignDialog from '../components/officer/AssignDialog'
import VerifyDialog from '../components/officer/VerifyDialog'

const TABS = [
    { key: 'NEW', label: 'Needs assigning', match: (t) => t.status === 'NEW' },
    { key: 'ACTIVE', label: 'In progress', match: (t) => ['ASSIGNED', 'IN_PROGRESS'].includes(t.status) },
    { key: 'VERIFY', label: 'To verify', match: (t) => t.status === 'PROOF_SUBMITTED' },
    { key: 'DONE', label: 'Resolved', match: (t) => t.status === 'RESOLVED' },
]

function Kpi({ label, value, active, onClick, tone = 'text-navy-700' }) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-pressed={active}
            className={`min-w-[140px] flex-1 cursor-pointer rounded-xl border-[1.5px] bg-white px-4 py-3.5 text-left ${
                active ? 'border-navy-700' : 'border-slate-200'
            }`}
        >
            <div className={`text-3xl font-bold ${tone}`}>{value ?? '–'}</div>
            <div className="text-[13px] font-semibold text-gray-700">{label}</div>
        </button>
    )
}

export default function OfficerDashboard() {
    const { user } = useAuth()
    const [stats, setStats] = useState(null)
    const [queue, setQueue] = useState(null)
    const [workers, setWorkers] = useState([])
    const [tab, setTab] = useState('NEW')
    const [overdueOnly, setOverdueOnly] = useState(false)
    const [assigning, setAssigning] = useState(null)
    const [verifying, setVerifying] = useState(null)

    const load = useCallback(async () => {
        const [s, q, w] = await Promise.all([officerApi.getStats(), officerApi.getQueue(), officerApi.getWorkers()])
        setStats(s)
        setQueue(q)
        setWorkers(w)
    }, [])

    useEffect(() => {
        load().catch((err) => {
            console.error(err)
            setQueue([])
        })
    }, [load])

    const workerById = useMemo(() => Object.fromEntries(workers.map((w) => [w.id, w])), [workers])

    const current = TABS.find((t) => t.key === tab)
    const now = Date.now()
    const visible = useMemo(
        () =>
            (queue ?? [])
                .filter((t) => current.match(t) && (!overdueOnly || (t.status !== 'RESOLVED' && t.dueAt < now)))
                .sort((a, b) => a.dueAt - b.dueAt),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [queue, tab, overdueOnly]
    )

    const counts = Object.fromEntries(TABS.map((t) => [t.key, (queue ?? []).filter(t.match).length]))
    const refresh = () => {
        setAssigning(null)
        setVerifying(null)
        load().catch(console.error)
    }

    return (
        <div className="mx-auto max-w-7xl">
            <h1 className="text-2xl font-bold text-navy-700">Complaint queue</h1>
            <p className="mb-5 mt-1 text-gray-600">
                {user.department} · {user.ward}. Earliest deadline first.
            </p>

            <div className="mb-6 flex flex-wrap gap-3">
                <Kpi label="Needs assigning" value={stats?.unassigned} active={tab === 'NEW'} onClick={() => { setTab('NEW'); setOverdueOnly(false) }} />
                <Kpi label="In progress" value={stats?.active} active={tab === 'ACTIVE' && !overdueOnly} onClick={() => { setTab('ACTIVE'); setOverdueOnly(false) }} />
                <Kpi label="To verify" value={stats?.toVerify} active={tab === 'VERIFY'} onClick={() => { setTab('VERIFY'); setOverdueOnly(false) }} />
                <Kpi label="Overdue" value={stats?.overdue} tone="text-red-800" active={overdueOnly}
                     onClick={() => { setOverdueOnly((v) => !v); setTab('ACTIVE') }} />
            </div>

            <div className="flex flex-wrap items-start gap-6">
                <section className="min-w-0 flex-[999_1_620px]">
                    <div role="tablist" aria-label="Complaint status" className="mb-3 flex flex-wrap gap-2">
                        {TABS.map((t) => (
                            <button
                                key={t.key}
                                role="tab"
                                aria-selected={tab === t.key}
                                onClick={() => { setTab(t.key); setOverdueOnly(false) }}
                                className={`min-h-10 cursor-pointer rounded-full border-[1.5px] border-navy-700 px-4 text-[13px] font-semibold ${
                                    tab === t.key ? 'bg-navy-700 text-white' : 'bg-white text-navy-700'
                                }`}
                            >
                                {t.label} ({counts[t.key]})
                            </button>
                        ))}
                    </div>

                    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                        {queue === null ? (
                            <div className="p-5"><Skeleton variant="rounded" height={240} /></div>
                        ) : visible.length === 0 ? (
                            <p className="px-5 py-12 text-center text-sm text-gray-600">Nothing here right now.</p>
                        ) : (
                            <table className="w-full min-w-[820px] border-collapse text-left text-sm">
                                <thead>
                                <tr className="bg-navy-50 text-[13px] text-slate-700">
                                    <th scope="col" className="px-4 py-3 font-semibold">Complaint</th>
                                    <th scope="col" className="px-4 py-3 font-semibold">Priority</th>
                                    <th scope="col" className="px-4 py-3 font-semibold">Deadline</th>
                                    <th scope="col" className="px-4 py-3 font-semibold">Assigned to</th>
                                    <th scope="col" className="px-4 py-3 font-semibold">Status</th>
                                    <th scope="col" className="px-4 py-3"><span className="sr-only">Action</span></th>
                                </tr>
                                </thead>
                                <tbody>
                                {visible.map((t) => (
                                    <tr key={t.id} className="border-t border-slate-200 align-top">
                                        <td className="px-4 py-3">
                                            <div className="text-xs font-semibold text-navy-700">{t.id}</div>
                                            <div className="font-medium text-gray-900">{t.title}</div>
                                            <div className="text-xs text-gray-600">
                                                {t.location} · {ago(t.createdAt)} · {t.supporters} supporting
                                            </div>
                                            <div className="mt-1 text-xs text-gray-600">
                                                AI: {t.ai.category} {Math.round(t.ai.confidence * 100)}%
                                            </div>
                                            {t.reopened && (
                                                <div className="mt-1 text-xs font-bold text-red-800">
                                                    Reopened by citizen: {t.reopenReason || 'not satisfied'}
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-4 py-3"><PriorityBadge priority={t.priority} /></td>
                                        <td className="px-4 py-3">
                                            {t.status === 'RESOLVED' ? <span className="text-gray-600">Done</span> : <SlaBadge dueAt={t.dueAt} />}
                                        </td>
                                        <td className="px-4 py-3">{workerById[t.assignedTo]?.name ?? <span className="text-gray-600">Not assigned</span>}</td>
                                        <td className="px-4 py-3"><WorkStatusChip status={t.status} /></td>
                                        <td className="px-4 py-3 text-right">
                                            {t.status === 'NEW' && (
                                                <button type="button" onClick={() => setAssigning(t)}
                                                        className="min-h-10 cursor-pointer whitespace-nowrap rounded-lg bg-navy-700 px-4 text-sm font-semibold text-white">
                                                    Assign
                                                </button>
                                            )}
                                            {['ASSIGNED', 'IN_PROGRESS'].includes(t.status) && (
                                                <button type="button" onClick={() => setAssigning(t)}
                                                        className="min-h-10 cursor-pointer whitespace-nowrap rounded-lg border-[1.5px] border-navy-700 bg-white px-4 text-sm font-semibold text-navy-700">
                                                    Reassign
                                                </button>
                                            )}
                                            {t.status === 'PROOF_SUBMITTED' && (
                                                <button type="button" onClick={() => setVerifying(t)}
                                                        className="min-h-10 cursor-pointer whitespace-nowrap rounded-lg bg-saffron-500 px-4 text-sm font-bold text-navy-700">
                                                    Verify
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </section>

                <aside className="min-w-0 flex-[1_1_260px] rounded-xl border border-slate-200 bg-white px-5 py-[18px]">
                    <h2 className="mb-3 text-lg font-bold text-navy-700">Your workers</h2>
                    <ul className="m-0 flex list-none flex-col gap-3 p-0">
                        {workers.map((w) => (
                            <li key={w.id} className="flex items-center justify-between gap-3">
                                <span className="text-[15px] text-gray-900">{w.name}</span>
                                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-gray-800">
                  {w.activeTasks} active
                </span>
                            </li>
                        ))}
                    </ul>
                </aside>
            </div>

            {assigning && <AssignDialog task={assigning} workers={workers} onClose={() => setAssigning(null)} onDone={refresh} />}
            {verifying && (
                <VerifyDialog
                    task={verifying}
                    workerName={workerById[verifying.assignedTo]?.name}
                    onClose={() => setVerifying(null)}
                    onDone={refresh}
                />
            )}
        </div>
    )
}