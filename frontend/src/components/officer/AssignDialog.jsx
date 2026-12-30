import { useState } from 'react'
import { Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material'
import toast from 'react-hot-toast'
import { officerApi } from '../../api'
import { PRIORITIES } from '../../constants/complaint'

const field = 'h-[42px] w-full rounded-lg border-[1.5px] border-slate-400 bg-white px-3 text-sm'
const label = 'mb-1 block text-[13px] font-semibold text-slate-700'

export default function AssignDialog({ task, workers, onClose, onDone }) {
    const [workerId, setWorkerId] = useState(task.assignedTo ?? '')
    const [priority, setPriority] = useState(task.priority)
    const [saving, setSaving] = useState(false)

    const submit = async () => {
        if (!workerId) return
        setSaving(true)
        try {
            await officerApi.assign({ id: task.id, workerId, priority })
            toast.success(`${task.id} assigned`)
            onDone()
        } catch {
            toast.error('Could not assign. Please try again.')
            setSaving(false)
        }
    }

    return (
        <Dialog open onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>Assign to a worker</DialogTitle>
            <DialogContent>
                <p className="mb-1 text-sm font-semibold text-navy-700">{task.id}</p>
                <p className="mb-4 text-[15px] text-gray-900">{task.title}</p>
                <p className="mb-4 rounded-lg bg-slate-100 p-3 text-[13px] text-gray-700">
                    AI suggests <strong>{task.ai.category}</strong> ({Math.round(task.ai.confidence * 100)}% match)
                    with <strong>{task.ai.priority.toLowerCase()}</strong> priority. You decide.
                </p>

                <div className="mb-4">
                    <label htmlFor="worker" className={label}>Worker</label>
                    <select id="worker" value={workerId} onChange={(e) => setWorkerId(e.target.value)} className={field}>
                        <option value="">Choose a worker</option>
                        {workers.filter((w) => w.available).map((w) => (
                            <option key={w.id} value={w.id}>{w.name} ({w.activeTasks} active)</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="prio" className={label}>Priority (sets the deadline)</label>
                    <select id="prio" value={priority} onChange={(e) => setPriority(e.target.value)} className={field}>
                        {PRIORITIES.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
                    </select>
                </div>
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 2 }}>
                <button type="button" onClick={onClose}
                        className="min-h-10 cursor-pointer rounded-lg border-[1.5px] border-navy-700 bg-white px-4 text-sm font-semibold text-navy-700">
                    Cancel
                </button>
                <button type="button" onClick={submit} disabled={!workerId || saving}
                        className="min-h-10 cursor-pointer rounded-lg bg-navy-700 px-5 text-sm font-semibold text-white disabled:opacity-50">
                    {saving ? 'Assigning…' : 'Assign'}
                </button>
            </DialogActions>
        </Dialog>
    )
}