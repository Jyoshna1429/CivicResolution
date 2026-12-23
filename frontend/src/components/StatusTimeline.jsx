import { Skeleton } from '@mui/material'

const dot = {
    done: 'border-green-800 bg-green-800 text-white',
    current: 'border-navy-700 bg-saffron-500 text-navy-700',
    todo: 'border-slate-400 bg-white text-slate-600',
}
const mark = { done: '✓', current: '●', todo: '' }

export default function StatusTimeline({ complaint, steps }) {
    return (
        <section className="min-w-0 flex-[1_1_340px] rounded-xl border border-slate-200 bg-white px-5 py-[18px]">
            <h2 className="text-lg font-bold text-navy-700">Complaint status</h2>
            <p className="mb-4 mt-1 text-[13px] text-gray-600">
                {complaint ? `${complaint.id} · ${complaint.title}` : 'Select a complaint'}
            </p>

            {steps === null ? (
                <div className="flex flex-col gap-3">
                    {[1, 2, 3, 4].map((i) => <Skeleton key={i} variant="rounded" height={40} />)}
                </div>
            ) : (
                <ol className="m-0 list-none p-0">
                    {steps.map((s, i) => (
                        <li key={s.label} className="flex gap-3.5">
                            <div className="flex flex-col items-center">
                                <div className={`flex h-7 w-7 items-center justify-center rounded-full border-2 text-sm font-bold ${dot[s.state]}`}>
                                    {mark[s.state]}
                                </div>
                                {i < steps.length - 1 && (
                                    <div className={`min-h-5 w-0.5 flex-1 ${s.state === 'done' ? 'bg-green-800' : 'bg-slate-300'}`} />
                                )}
                            </div>
                            <div className="pb-4">
                                <div className={`text-sm text-gray-800 ${s.state === 'current' ? 'font-bold' : 'font-medium'}`}>
                                    {s.label}{s.state === 'current' && ' (current)'}
                                </div>
                                <div className="text-[13px] text-gray-600">{s.detail}</div>
                                {s.at && <div className="text-xs text-gray-600">{s.at}</div>}
                            </div>
                        </li>
                    ))}
                </ol>
            )}

            <div className="mt-1 flex flex-wrap gap-2.5">
                <button type="button" className="min-h-9 cursor-pointer rounded-lg border-[1.5px] border-navy-700 bg-white px-3 text-[13px] font-semibold text-navy-700">Send reminder</button>
                <button type="button" className="min-h-9 cursor-pointer rounded-lg border-[1.5px] border-navy-700 bg-white px-3 text-[13px] font-semibold text-navy-700">Add a comment</button>
            </div>
        </section>
    )
}