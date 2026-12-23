import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Add from '@mui/icons-material/Add'
import { useAuth } from '../context/AuthContext'
import { complaintApi } from '../api'
import StatCard from '../components/StatCard'
import ComplaintsTable from '../components/ComplaintsTable'
import StatusTimeline from '../components/StatusTimeline'
import NearbyComplaintsCard from '../components/NearbyComplaintsCard'
import NotificationsCard from '../components/NotificationsCard'
import FeedbackCard from '../components/FeedbackCard'
export default function Dashboard() {
    const { user } = useAuth()
    const [stats, setStats] = useState(null)
    const [complaints, setComplaints] = useState(null)
    const [selectedId, setSelectedId] = useState(null)
    const [steps, setSteps] = useState(null)

    useEffect(() => {
        Promise.all([complaintApi.getStats(), complaintApi.getMine()]).then(([s, list]) => {
            setStats(s)
            setComplaints(list)
            setSelectedId(list[0]?.id ?? null)
        })
    }, [])

    useEffect(() => {
        if (!selectedId) return
        setSteps(null)
        complaintApi.getTimeline(selectedId).then(setSteps)
    }, [selectedId])

    const recent = complaints ? complaints.slice(0, 5) : null
    const selected = complaints?.find((c) => c.id === selectedId)
    const firstName = user.name.split(' ')[0]

    return (
        <div className="mx-auto flex max-w-6xl flex-col gap-6">
            <section className="flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-navy-700 px-8 py-7 text-white">
                <div className="max-w-xl">
                    <h1 className="mb-1.5 text-3xl font-bold leading-tight">Welcome back, {firstName}</h1>
                    <p className="text-base text-blue-100">Your voice matters. Help us make your city better.</p>
                </div>
                <div className="flex flex-wrap gap-3">
                    <Link
                        to="/complaints/new"
                        className="inline-flex min-h-12 items-center gap-2 rounded-[10px] bg-saffron-500 px-6 text-base font-bold text-navy-700 no-underline"
                    >
                        <Add /> Report a problem
                    </Link>
                    <Link
                        to="/track"
                        className="inline-flex min-h-12 items-center rounded-[10px] border-[1.5px] border-white px-5 text-base font-semibold text-white no-underline"
                    >
                        Track a complaint
                    </Link>
                </div>
            </section>

            <section aria-label="Complaint summary" className="flex flex-wrap gap-4">
                <StatCard label="Total complaints" value={stats?.total} note="All time" noteClass="bg-slate-200 text-gray-800" />
                <StatCard label="Pending" value={stats?.pending} note="Awaiting action" noteClass="bg-amber-100 text-amber-800" />
                <StatCard label="In progress" value={stats?.inProgress} note="Officer working" noteClass="bg-blue-100 text-blue-800" />
                <StatCard
                    label="Resolved"
                    value={stats?.resolved}
                    note={stats?.awaitingFeedback ? `${stats.awaitingFeedback} need your feedback` : 'All closed'}
                    noteClass="bg-green-100 text-green-800"
                />
            </section>

            <div className="flex flex-wrap items-start gap-6">
                <ComplaintsTable
                    complaints={recent}
                    total={stats?.total ?? ''}
                    selectedId={selectedId}
                    onSelect={setSelectedId}
                />
                <StatusTimeline complaint={selected} steps={steps} />
            </div>
            <div className="flex flex-wrap items-start gap-6">
                <NearbyComplaintsCard />
            </div>

            <div className="flex flex-wrap items-start gap-6">
                <div className="min-w-0 flex-[1_1_340px]"><NotificationsCard /></div>
                <div className="min-w-0 flex-[1_1_340px]"><FeedbackCard /></div>
            </div>
        </div>
    )
}