import { useState } from 'react'
import toast from 'react-hot-toast'
import { complaintApi } from '../api'

const OPTIONS = [
    { value: 'HAPPY', label: 'Satisfied' },
    { value: 'NEUTRAL', label: 'Okay' },
    { value: 'NOT_SATISFIED', label: 'Not satisfied' },
]

export default function RatingBox({ id, onDone }) {
    const [rating, setRating] = useState('')
    const [comment, setComment] = useState('')
    const [error, setError] = useState('')
    const [saving, setSaving] = useState(false)

    const submit = async () => {
        if (!rating) return setError('Please choose how you feel about the fix.')
        if (rating === 'NOT_SATISFIED' && comment.trim().length < 5) {
            return setError('Please tell us what is still wrong, so we can fix it.')
        }
        setError('')
        setSaving(true)
        try {
            const res = await complaintApi.rate(id, { rating, comment: comment.trim() })
            toast.success(res.reopened ? 'Complaint reopened and sent back to the department' : 'Thank you for your feedback')
            onDone()
        } catch {
            toast.error('Could not save your rating. Please try again.')
            setSaving(false)
        }
    }

    return (
        <div className="mt-4 rounded-lg bg-slate-100 p-4">
            <h3 className="mb-2 text-[15px] font-bold text-gray-900">Was the problem fixed properly?</h3>
            <div role="group" aria-label="Your rating" className="mb-3 flex flex-wrap gap-2">
                {OPTIONS.map((o) => (
                    <button
                        key={o.value}
                        type="button"
                        aria-pressed={rating === o.value}
                        onClick={() => setRating(o.value)}
                        className={`min-h-11 cursor-pointer rounded-lg border-[1.5px] border-navy-700 px-4 text-sm font-semibold ${
                            rating === o.value ? 'bg-navy-700 text-white' : 'bg-white text-navy-700'
                        }`}
                    >
                        {o.label}
                    </button>
                ))}
            </div>
            <label htmlFor="rating-comment" className="mb-1 block text-[13px] font-semibold text-slate-700">
                {rating === 'NOT_SATISFIED' ? 'What is still wrong?' : 'Comments (optional)'}
            </label>
            <textarea
                id="rating-comment"
                rows={2}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full rounded-lg border-[1.5px] border-slate-400 bg-white p-3 text-sm"
            />
            {error && <p role="alert" className="mt-1 text-[13px] font-medium text-red-800">{error}</p>}
            <button
                type="button"
                onClick={submit}
                disabled={saving}
                className="mt-3 min-h-11 cursor-pointer rounded-lg bg-navy-700 px-5 text-sm font-semibold text-white disabled:opacity-60"
            >
                {saving ? 'Sending…' : rating === 'NOT_SATISFIED' ? 'Reopen complaint' : 'Send feedback'}
            </button>
        </div>
    )
}