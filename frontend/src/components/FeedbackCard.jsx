import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Skeleton } from '@mui/material'
import SentimentSatisfiedAlt from '@mui/icons-material/SentimentSatisfiedAlt'
import SentimentNeutral from '@mui/icons-material/SentimentNeutral'
import SentimentDissatisfied from '@mui/icons-material/SentimentDissatisfied'
import { complaintApi } from '../api'

const options = [
    { value: 'HAPPY', label: 'Happy', Icon: SentimentSatisfiedAlt, color: 'text-green-800' },
    { value: 'NEUTRAL', label: 'Neutral', Icon: SentimentNeutral, color: 'text-slate-600' },
    { value: 'NOT_SATISFIED', label: 'Not satisfied', Icon: SentimentDissatisfied, color: 'text-red-800' },
]

export default function FeedbackCard() {
    const [item, setItem] = useState(undefined) // undefined = loading, null = nothing to rate
    const [sent, setSent] = useState(null)

    useEffect(() => {
        complaintApi.getFeedbackPending().then(setItem)
    }, [])

    const rate = async (value) => {
        await complaintApi.submitFeedback(item.id, value)
        setSent(value)
    }

    if (item === null) return null

    return (
        <section className="rounded-xl border border-slate-200 bg-white px-5 py-[18px]">
            <h2 className="text-lg font-bold text-navy-700">How did we do?</h2>

            {item === undefined ? (
                <Skeleton variant="rounded" height={180} className="mt-3" />
            ) : (
                <>
                    <p className="mb-3 mt-1 text-[13px] text-gray-600">
                        {item.title} · {item.id} · Resolved{' '}
                        {new Date(item.resolvedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                    </p>

                    {item.proofPhotoUrl ? (
                        <img src={item.proofPhotoUrl} alt="Photo of the finished work, uploaded by the officer"
                             className="aspect-video w-full rounded-[10px] object-cover" />
                    ) : (
                        <div className="flex aspect-video w-full items-center justify-center rounded-[10px] bg-[#E6EAF2] text-[13px] text-slate-700">
                            Resolution photo from officer
                        </div>
                    )}

                    {sent ? (
                        <p role="status" className="mt-4 rounded-lg bg-green-100 px-3.5 py-3 text-sm text-green-800">
                            {sent === 'NOT_SATISFIED'
                                ? 'Thank you. We are sorry it was not resolved properly. You can reopen the complaint below.'
                                : 'Thank you for your feedback.'}
                        </p>
                    ) : (
                        <div className="my-3.5 flex gap-2.5">
                            {options.map(({ value, label, Icon, color }) => (
                                <button
                                    key={value}
                                    type="button"
                                    onClick={() => rate(value)}
                                    className={`flex min-h-[70px] flex-1 cursor-pointer flex-col items-center justify-center gap-1 rounded-[10px] border-[1.5px] border-slate-400 bg-white text-[13px] font-semibold hover:bg-navy-50 ${color}`}
                                >
                                    <Icon />
                                    {label}
                                </button>
                            ))}
                        </div>
                    )}

                    <p className="text-[13px] leading-relaxed text-gray-600">
                        Not satisfied? You can{' '}
                        <Link to={`/complaints/${item.id}`} className="font-semibold text-navy-700 underline">reopen this complaint</Link>{' '}
                        or file an appeal to a senior officer.
                    </p>
                </>
            )}
        </section>
    )
}