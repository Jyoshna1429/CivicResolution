import { useState } from 'react'
import { Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material'
import toast from 'react-hot-toast'
import { officerApi } from '../../api'
import { ago } from '../../utils/time'

export default function VerifyDialog({ task, workerName, onClose, onDone }) {
    const [reason, setReason] = useState('')
    const [saving, setSaving] = useState(false)

    const run = async (fn, okMsg) => {
        setSaving(true)
        try {
            await fn()
            toast.success(okMsg)
            onDone()
        } catch {
            toast.error('Something went wrong. Please try again.')
            setSaving(false)
        }
    }

    const photos = task.proof?.photos ?? []

    return (
        <Dialog open onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>Check the finished work</DialogTitle>
            <DialogContent>
                <p className="mb-1 text-sm font-semibold text-navy-700">{task.id}</p>
                <p className="mb-4 text-[15px] text-gray-900">{task.title}</p>

                <div className="mb-4 rounded-lg bg-slate-100 p-3.5 text-sm">
                    <div className="mb-1 text-[13px] font-semibold text-gray-600">
                        {workerName ?? 'Worker'} reported {task.proof ? ago(task.proof.at) : ''}
                    </div>
                    <div>{task.proof?.note || 'No note added.'}</div>
                </div>

                {photos.length > 0 ? (
                    <div className="mb-4 grid grid-cols-2 gap-3">
                        {photos.map((p) => (
                            <figure key={p.src} className="m-0">
                                <img src={p.src} alt={`${p.label} photo`} className="h-36 w-full rounded-lg object-cover" />
                                <figcaption className="mt-1 text-xs text-gray-600">{p.label}</figcaption>
                            </figure>
                        ))}
                    </div>
                ) : (
                    <p className="mb-4 text-[13px] text-gray-600">No photos attached (demo data).</p>
                )}

                <label htmlFor="reason" className="mb-1 block text-[13px] font-semibold text-slate-700">
                    If the work is not done properly, tell the worker what is missing
                </label>
                <textarea id="reason" rows={2} value={reason} onChange={(e) => setReason(e.target.value)}
                          className="w-full rounded-lg border-[1.5px] border-slate-400 p-3 text-sm" />
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 2, flexWrap: 'wrap', gap: 1 }}>
                <button type="button" onClick={onClose}
                        className="min-h-10 cursor-pointer rounded-lg border-[1.5px] border-navy-700 bg-white px-4 text-sm font-semibold text-navy-700">
                    Close
                </button>
                <button type="button" disabled={!reason.trim() || saving}
                        onClick={() => run(() => officerApi.sendBack(task.id, reason.trim()), 'Sent back to the worker')}
                        className="min-h-10 cursor-pointer rounded-lg border-[1.5px] border-red-800 bg-white px-4 text-sm font-semibold text-red-800 disabled:opacity-50">
                    Send back
                </button>
                <button type="button" disabled={saving}
                        onClick={() => run(() => officerApi.resolve(task.id), `${task.id} marked resolved`)}
                        className="min-h-10 cursor-pointer rounded-lg bg-saffron-500 px-5 text-sm font-bold text-navy-700 disabled:opacity-50">
                    Mark resolved
                </button>
            </DialogActions>
        </Dialog>
    )
}