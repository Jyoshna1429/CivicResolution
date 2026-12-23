import { useEffect, useState } from 'react'

const sizes = { small: '87.5%', normal: '100%', large: '112.5%' }

export default function UtilityBar() {
    const [size, setSize] = useState(() => localStorage.getItem('textSize') || 'normal')

    useEffect(() => {
        document.documentElement.style.fontSize = sizes[size]
        localStorage.setItem('textSize', size)
    }, [size])

    const btn = (active) =>
        `rounded-md border border-white/55 px-2.5 py-1.5 text-[13px] text-white hover:bg-white/10 cursor-pointer ${
            active ? 'bg-white/25 font-bold' : ''
        }`

    return (
        <div className="bg-navy-950 text-white text-[13px]">
            <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 px-4 md:px-8 py-1.5">
                <a href="#main" className="underline">Skip to main content</a>

                <div className="flex flex-wrap items-center gap-2">
                    <span>Text size</span>
                    <button type="button" aria-label="Decrease text size" aria-pressed={size === 'small'}
                            onClick={() => setSize('small')} className={btn(size === 'small')}>A-</button>
                    <button type="button" aria-label="Default text size" aria-pressed={size === 'normal'}
                            onClick={() => setSize('normal')} className={btn(size === 'normal')}>A</button>
                    <button type="button" aria-label="Increase text size" aria-pressed={size === 'large'}
                            onClick={() => setSize('large')} className={btn(size === 'large')}>A+</button>

                    <button type="button" className={`${btn(false)} ml-2`}>High contrast</button>

                    <span className="ml-2">Language</span>
                    <button type="button" className="rounded-md bg-white px-2.5 py-1.5 font-bold text-navy-950 cursor-pointer">English</button>
                    <button type="button" className={btn(false)}>हिन्दी</button>
                    <button type="button" className={btn(false)}>தமிழ்</button>
                    <button type="button" className={btn(false)}>More languages</button>
                </div>
            </div>
        </div>
    )
}