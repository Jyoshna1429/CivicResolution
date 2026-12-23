export function LogoMark({ size = 44, light = false }) {
    const bg = light ? '#FFFFFF' : '#0F2A6B'
    const pin = light ? '#0F2A6B' : '#FFFFFF'
    const tick = light ? '#FFFFFF' : '#0F2A6B'
    return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
            <rect width="48" height="48" rx="12" fill={bg} />
            <path
                d="M24 9c-6.6 0-12 5.2-12 11.7 0 8.2 10.1 17.4 11 18.2.6.5 1.4.5 2 0 .9-.8 11-10 11-18.2C36 14.2 30.6 9 24 9z"
                fill={pin}
            />
            <path
                d="M18.5 21.5l4 4 7-8"
                stroke={tick}
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
            />
        </svg>
    )
}

export default function Logo({ size = 44, light = false, subtitle = true }) {
    return (
        <div className="flex items-center gap-3">
            <LogoMark size={size} light={light} />
            <div className="leading-tight">
                <div className={`text-2xl font-bold ${light ? 'text-white' : 'text-navy-700'}`}>CivicAI</div>
                {subtitle && (
                    <div className={`text-xs ${light ? 'text-white/80' : 'text-gray-600'}`}>
                        Grievance &amp; Resolution Platform
                    </div>
                )}
            </div>
        </div>
    )
}