import { useCallback, useEffect, useState } from 'react'
import { Skeleton } from '@mui/material'
import toast from 'react-hot-toast'
import { officerApi } from '../api'

const inputCls = 'h-[42px] w-full rounded-lg border-[1.5px] border-slate-400 bg-white px-3 text-sm'

export default function OfficerWorkers() {
    const [workers, setWorkers] = useState(null)
    const [form, setForm] = useState({ name: '', phone: '' })
    const [error, setError] = useState('')
    const [saving, setSaving] = useState(false)

    const load = useCallback(() => officerApi.getWorkers().then(setWorkers).catch(() => setWorkers([])), [])
    useEffect(() => { load() }, [load])

    const toggle = async (w) => {
        try {
            await officerApi.setAvailability(w.id, !w.available)
            toast.success(`${w.name} marked ${w.available ? 'on leave' : 'available'}`)
            load()
        } catch {
            toast.error('Could not update. Please try again.')
        }
    }

    const add = async (e) => {
        e.preventDefault()
        if (form.name.trim().length < 3) return setError('Enter the worker\'s full name.')
        if (!/^[0-9 +]{10,14}$/.test(form.phone.trim())) return setError('Enter a valid 10-digit phone number.')
        setError('')
        setSaving(true)
        try {
            await officerApi.addWorker({ name: form.name.trim(), phone: form.phone.trim() })
            toast.success('Worker added')
            setForm({ name: '', phone: '' })
            load()
        } catch {
            toast.error('Could not add the worker. Please try again.')
        } finally {
            setSaving(false)
        }
    }

    return (
        <div className="mx-auto max-w-5xl">
            <h1 className="text-2xl font-bold text-navy-700">Workers</h1>
            <p className="mb-5 mt-1 text-gray-600">Your field team. Workers on leave do not appear when you assign a complaint.</p>

            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                {workers === null ? (
                    <div className="p-5"><Skeleton variant="rounded" height={180} /></div>
                ) : (
                    <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                        <thead>
                        <tr className="bg-navy-50 text-[13px] text-slate-700">
                            <th scope="col" className="px-4 py-3 font-semibold">Name</th>
                            <th scope="col" className="px-4 py-3 font-semibold">Phone</th>
                            <th scope="col" className="px-4 py-3 font-semibold">Active jobs</th>
                            <th scope="col" className="px-4 py-3 font-semibold">Completed</th>
                            <th scope="col" className="px-4 py-3 font-semibold">Available</th>
                        </tr>
                        </thead>
                        <tbody>
                        {workers.map((w) => (
                            <tr key={w.id} className="border-t border-slate-200">
                                <td className="px-4 py-3 font-medium text-gray-900">{w.name}</td>
                                <td className="whitespace-nowrap px-4 py-3">{w.phone}</td>
                                <td className="px-4 py-3">{w.activeTasks}</td>
                                <td className="px-4 py-3">{w.completed}</td>
                                <td className="px-4 py-3">
                                    <button
                                        type="button"
                                        role="switch"
                                        aria-checked={w.available}
                                        aria-label={`${w.name} is ${w.available ? 'available' : 'on leave'}`}
                                        onClick={() => toggle(w)}
                                        className={`min-h-10 cursor-pointer rounded-full border-[1.5px] px-4 text-[13px] font-semibold ${
                                            w.available ? 'border-green-800 bg-green-100 text-green-800' : 'border-slate-400 bg-slate-100 text-gray-700'
                                        }`}
                                    >
                                        {w.available ? 'Available' : 'On leave'}
                                    </button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                )}
            </div>

            <form onSubmit={add} noValidate className="mt-6 rounded-xl border border-slate-200 bg-white px-5 py-[18px]">
                <h2 className="mb-3 text-lg font-bold text-navy-700">Add a worker</h2>
                <div className="flex flex-wrap items-end gap-3">
                    <div className="min-w-[200px] flex-1">
                        <label htmlFor="wname" className="mb-1 block text-[13px] font-semibold text-slate-700">Full name</label>
                        <input id="wname" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls} />
                    </div>
                    <div className="min-w-[200px] flex-1">
                        <label htmlFor="wphone" className="mb-1 block text-[13px] font-semibold text-slate-700">Phone</label>
                        <input id="wphone" inputMode="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputCls} />
                    </div>
                    <button type="submit" disabled={saving}
                            className="min-h-[42px] cursor-pointer rounded-lg bg-navy-700 px-5 text-sm font-semibold text-white disabled:opacity-60">
                        {saving ? 'Adding…' : 'Add worker'}
                    </button>
                </div>
                {error && <p role="alert" className="mt-2 text-[13px] font-medium text-red-800">{error}</p>}
            </form>
        </div>
    )
}