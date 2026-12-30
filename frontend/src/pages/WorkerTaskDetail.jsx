import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Alert, Skeleton } from '@mui/material'
import toast from 'react-hot-toast'
import { workerApi } from '../api'
import TaskMap from '../components/TaskMap'
import { PriorityBadge, SlaBadge, WorkStatusChip } from '../components/officer/badges'

function PhotoField({ label, file, onChange }) {
    const url = useMemo(() => (file ? URL.createObjectURL(file) : null), [file])
    const id = `photo-${label}`
    return (
        <div>
            <label htmlFor={id} className="mb-1 block text-[13px] font-semibold text-slate-700">{label} photo</label>
            <input
                id={id}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={(e) => onChange(e.target.files?.[0] ?? null)}
                className="block w-full text-sm file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-navy-700 file:px-4 file:py-3 file:text-sm file:font-semibold file:text-white"
            />
            {url && <img src={url} alt={`${label} preview`} className="mt-2 max-h-48 w-full rounded-[10px] object-cover" />}
        </div>
    )
}

export default function WorkerTaskDetail() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [task, setTask] = useState(null)
    const [error, setError] = useState(false)
    const [busy, setBusy] = useState(false)
    const [note, setNote] = useState('')
    const [before, setBefore] = useState(null)
    const [after, setAfter] = useState(null)
    const [formError, setFormError] = useState('')

    const load = useCallback(
        () => workerApi.getTask(id).then(setTask).catch(() => setError(true)),
        [id]
    )
    useEffect(() => { load() }, [load])

    const start = async () => {
        setBusy(true)
        try {
            await workerApi.start(id)
            toast.success('Work started')
            await load()
        } catch {
            toast.error('Could not start. Please try again.')
        } finally {
            setBusy(false)
        }
    }

    const submit = async (e) => {
        e.preventDefault()
        if (!before || !after) {
            setFormError('Please add both a before photo and an after photo.')
            return
        }
        setFormError('')
        setBusy(true)
        try {
            await workerApi.submitProof({ id, note: note.trim(), before, after })
            toast.success('Sent to your officer for checking')
            navigate('/worker')
        } catch {
            toast.error('Could not send. Please try again.')
            setBusy(false)
        }
    }

    if (error) {
        return (
            <div className="mx-auto max-w-xl rounded-xl border border-slate-200 bg-white px-6 py-10 text-center">
                <h1 className="text-xl font-bold text-navy-700">Task not found</h1>
                <Link to="/worker" className="mt-3 inline-block font-semibold text-navy-700 underline">Back to My tasks</Link>
            </div>
        )
    }
    if (!task) return <div className="mx-auto max-w-2xl"><Skeleton variant="rounded" height={360} /></div>

    return (
        <div className="mx-auto flex max-w-2xl flex-col gap-5">
            <Link to="/worker" className="text-sm font-semibold text-navy-700 underline">← Back to My tasks</Link>

            <section className="rounded-xl border border-slate-200 bg-white px-5 py-[18px]">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-navy-700">{task.id}</span>
                    <WorkStatusChip status={task.status} />
                </div>
                <h1 className="mb-2 text-xl font-bold text-gray-900">{task.title}</h1>
                <p className="mb-4 text-[15px] leading-relaxed text-gray-800">{task.description}</p>
                <div className="flex flex-wrap items-center gap-2 text-sm">
                    <PriorityBadge priority={task.priority} />
                    {task.status !== 'RESOLVED' && <SlaBadge dueAt={task.dueAt} />}
                    <span className="text-gray-600">{task.location} · {task.ward}</span>
                </div>
            </section>

            {task.sentBackReason && task.status === 'IN_PROGRESS' && (
                <Alert severity="warning">
                    Your officer asked for changes: {task.sentBackReason}
                </Alert>
            )}

            <section className="rounded-xl border border-slate-200 bg-white px-5 py-[18px]">
                <h2 className="mb-3 text-lg font-bold text-navy-700">Location</h2>
                <TaskMap lat={task.lat} lng={task.lng} />
            </section>

            {task.status === 'ASSIGNED' && (
                <button
                    type="button"
                    onClick={start}
                    disabled={busy}
                    className="min-h-14 cursor-pointer rounded-[10px] bg-saffron-500 text-base font-bold text-navy-700 disabled:opacity-60"
                >
                    {busy ? 'Starting…' : 'Start work'}
                </button>
            )}

            {task.status === 'IN_PROGRESS' && (
                <form onSubmit={submit} noValidate className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white px-5 py-[18px]">
                    <h2 className="text-lg font-bold text-navy-700">Finished? Send proof</h2>
                    <PhotoField label="Before" file={before} onChange={setBefore} />
                    <PhotoField label="After" file={after} onChange={setAfter} />
                    <div>
                        <label htmlFor="note" className="mb-1 block text-[13px] font-semibold text-slate-700">What did you do? (optional)</label>
                        <textarea
                            id="note"
                            rows={3}
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            className="w-full rounded-lg border-[1.5px] border-slate-400 p-3 text-sm"
                        />
                    </div>
                    {formError && <p role="alert" className="text-[13px] font-medium text-red-800">{formError}</p>}
                    <button
                        type="submit"
                        disabled={busy}
                        className="min-h-14 cursor-pointer rounded-[10px] bg-saffron-500 text-base font-bold text-navy-700 disabled:opacity-60"
                    >
                        {busy ? 'Sending…' : 'Send for checking'}
                    </button>
                </form>
            )}

            {task.status === 'PROOF_SUBMITTED' && (
                <p role="status" className="rounded-xl bg-teal-100 p-4 text-sm font-medium text-teal-900">
                    Sent to your officer. You will see it under Completed once it is verified.
                </p>
            )}
        </div>
    )
}