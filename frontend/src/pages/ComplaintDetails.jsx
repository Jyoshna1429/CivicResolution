import { useCallback, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Alert, Skeleton } from '@mui/material'
import Check from '@mui/icons-material/Check'
import { complaintApi } from '../api'
import StatusChip from '../components/StatusChip'
import RatingBox from '../components/RatingBox'

const PRIORITY_LABEL = { LOW: 'Low', MEDIUM: 'Medium', HIGH: 'High' }
const RATING_LABEL = { HAPPY: 'Satisfied', NEUTRAL: 'Okay', NOT_SATISFIED: 'Not satisfied' }

function Fact({ term, children }) {
    return (
        <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-gray-600">{term}</dt>
            <dd className="mt-0.5 text-[15px] text-gray-900">{children}</dd>
        </div>
    )
}

export default function ComplaintDetails() {
    const { id } = useParams()
    const [data, setData] = useState(null)
    const [error, setError] = useState(false)
    const [sending, setSending] = useState(false)

    const load = useCallback(
        () => complaintApi.getById(id).then(setData).catch(() => setError(true)),
        [id]
    )

    useEffect(() => {
        setData(null)
        setError(false)
        load()
    }, [load])

    const remind = async () => {
        setSending(true)
        try {
            await complaintApi.sendReminder(data.id)
            toast.success('Reminder sent to the department')
        } catch {
            toast.error('Could not send the reminder. Please try again.')
        } finally {
            setSending(false)
        }
    }

    if (error) {
        return (
            <div className="mx-auto max-w-xl rounded-xl border border-slate-200 bg-white px-6 py-10 text-center">
                <h1 className="text-xl font-bold text-navy-700">Complaint not found</h1>
                <p className="mb-5 mt-2 text-gray-600">
                    We could not find a complaint with the ID <strong>{id}</strong>. Check the ID and try again.
                </p>
                <Link to="/complaints" className="font-semibold text-navy-700 underline">Go to My complaints</Link>
            </div>
        )
    }

    if (!data) {
        return (
            <div className="mx-auto max-w-6xl">
                <Skeleton variant="rounded" height={420} />
            </div>
        )
    }

    const photos = data.proof?.photos ?? []

    return (
        <div className="mx-auto max-w-6xl">
            <Link to="/complaints" className="text-sm font-semibold text-navy-700 underline">
                ← Back to My complaints
            </Link>

            <div className="mb-5 mt-3 flex flex-wrap items-center gap-3">
                <h1 className="text-2xl font-bold text-navy-700">{data.id}</h1>
                <StatusChip status={data.status} />
            </div>

            {data.reopened && data.status !== 'RESOLVED' && (
                <Alert severity="info" className="mb-5">
                    You reopened this complaint. It has been sent back to the department.
                </Alert>
            )}

            <div className="flex flex-wrap items-start gap-6">
                <div className="flex min-w-0 flex-[999_1_480px] flex-col gap-6">
                    <section className="rounded-xl border border-slate-200 bg-white px-5 py-[18px]">
                        <h2 className="mb-2 text-lg font-bold text-navy-700">{data.title}</h2>
                        <p className="mb-5 whitespace-pre-line text-[15px] leading-relaxed text-gray-800">{data.description}</p>
                        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
                            <Fact term="Category">{data.category}</Fact>
                            <Fact term="Department">{data.department}</Fact>
                            <Fact term="Priority">{PRIORITY_LABEL[data.priority] ?? data.priority}</Fact>
                            <Fact term="Filed on">{data.createdAt}</Fact>
                            <Fact term="Location">{data.location}</Fact>
                            <Fact term="Ward">{data.ward}</Fact>
                            <Fact term="Assigned to">{data.officer ?? 'Not assigned yet'}</Fact>
                            <Fact term="People supporting">{data.supporters}</Fact>
                        </dl>
                    </section>

                    <section className="rounded-xl border border-slate-200 bg-white px-5 py-[18px]">
                        {data.status === 'RESOLVED' ? (
                            <>
                                <h2 className="mb-2 text-lg font-bold text-navy-700">Resolution</h2>
                                {data.proof?.note && <p className="mb-3 text-[15px] text-gray-800">{data.proof.note}</p>}
                                {photos.length > 0 && (
                                    <div className="mb-3 grid grid-cols-2 gap-3">
                                        {photos.map((p) => (
                                            <figure key={p.src} className="m-0">
                                                <img src={p.src} alt={`${p.label} photo of the work`} className="h-40 w-full rounded-lg object-cover" />
                                                <figcaption className="mt-1 text-xs text-gray-600">{p.label}</figcaption>
                                            </figure>
                                        ))}
                                    </div>
                                )}
                                {data.rating ? (
                                    <p className="rounded-lg bg-green-100 p-3 text-sm font-medium text-green-800">
                                        Thank you. You rated this: {RATING_LABEL[data.rating.value]}.
                                    </p>
                                ) : (
                                    <RatingBox id={data.id} onDone={load} />
                                )}
                            </>
                        ) : (
                            <>
                                <h2 className="mb-1 text-lg font-bold text-navy-700">What can you do?</h2>
                                <p className="mb-3 text-sm text-gray-700">
                                    Not getting a response? Send a reminder to the department.
                                </p>
                                <button
                                    type="button"
                                    onClick={remind}
                                    disabled={sending}
                                    className="min-h-11 cursor-pointer rounded-lg bg-navy-700 px-5 text-sm font-semibold text-white disabled:opacity-60"
                                >
                                    {sending ? 'Sending…' : 'Send a reminder'}
                                </button>
                            </>
                        )}
                    </section>
                </div>

                <aside className="min-w-0 flex-[1_1_320px] rounded-xl border border-slate-200 bg-white px-5 py-[18px]">
                    <h2 className="mb-4 text-lg font-bold text-navy-700">Progress</h2>
                    <ol className="m-0 list-none p-0">
                        {data.timeline.map((s, i) => {
                            const last = i === data.timeline.length - 1
                            const color =
                                s.state === 'done' ? 'bg-navy-700 text-white'
                                    : s.state === 'current' ? 'bg-saffron-500 text-navy-700'
                                        : 'bg-slate-200 text-gray-600'
                            return (
                                <li key={s.label} aria-current={s.state === 'current' ? 'step' : undefined} className="flex gap-3">
                                    <div className="flex flex-col items-center">
                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${color}`}>
                      {s.state === 'done' ? <Check sx={{ fontSize: 16 }} /> : i + 1}
                    </span>
                                        {!last && <span className={`my-1 w-0.5 flex-1 ${s.state === 'done' ? 'bg-navy-700' : 'bg-slate-300'}`} />}
                                    </div>
                                    <div className={last ? 'pb-0' : 'pb-5'}>
                                        <div className={`text-[15px] ${s.state === 'todo' ? 'text-gray-600' : 'font-semibold text-gray-900'}`}>
                                            {s.label}
                                        </div>
                                        <div className="text-[13px] text-gray-600">
                                            {s.detail}{s.at ? ` · ${s.at}` : ''}
                                        </div>
                                    </div>
                                </li>
                            )
                        })}
                    </ol>
                </aside>
            </div>
        </div>
    )
}