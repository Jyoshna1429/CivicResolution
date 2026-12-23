import { Skeleton } from '@mui/material'

export default function StatCard({ label, value, note, noteClass }) {
    return (
        <div className="flex-1 basis-[200px] rounded-xl border border-slate-200 bg-white px-5 py-4">
            <div className="text-sm font-semibold text-slate-700">{label}</div>
            <div className="my-1 text-[42px] font-bold leading-tight text-navy-700">
                {value ?? <Skeleton width={40} />}
            </div>
            <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${noteClass}`}>{note}</span>
        </div>
    )
}