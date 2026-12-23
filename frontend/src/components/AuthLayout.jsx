
import { useEffect, useState } from 'react'
import Construction from '@mui/icons-material/Construction'
import LightbulbOutlined from '@mui/icons-material/LightbulbOutlined'
import DeleteOutlined from '@mui/icons-material/DeleteOutlined'
import WaterDropOutlined from '@mui/icons-material/WaterDropOutlined'
import Logo from './Logo'

const slides = [
    {
        img: '/auth/slide1.jpg',
        Icon: Construction,
        title: 'Broken roads?',
        text: 'Report potholes and road damage in seconds.',
    },
    {
        img: '/auth/slide2.jpg',
        Icon: LightbulbOutlined,
        title: 'Street lights out?',
        text: 'Get dark spots fixed faster.',
    },
    {
        img: '/auth/slide3.jpg',
        Icon: DeleteOutlined,
        title: 'Garbage piling up?',
        text: 'Flag it and track the cleanup.',
    },
    {
        img: '/auth/slide4.jpg',
        Icon: WaterDropOutlined,
        title: 'Water or drainage issues?',
        text: 'Send it to the right department.',
    },
]

export default function AuthLayout({ title, subtitle, children }) {
    const [active, setActive] = useState(0)

    useEffect(() => {
        const id = setInterval(() => {
            setActive((a) => (a + 1) % slides.length)
        }, 5000)

        return () => clearInterval(id)
    }, [])

    const { Icon, title: slideTitle, text } = slides[active]

    return (
        <div className="min-h-screen grid md:grid-cols-2">

            {/* Animated brand panel */}
            <div className="relative hidden md:flex flex-col justify-between overflow-hidden text-white p-12 auth-gradient">

                {slides.map((s, i) => (
                    <div
                        key={s.img}
                        className={`absolute inset-0 bg-cover bg-center kenburns transition-opacity duration-1000 ${
    i === active ? 'opacity-100' : 'opacity-0'
}`}
                        style={{ backgroundImage: `url(${s.img})` }}
                    />
                ))}

                <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/10 to-transparent" />
                <div className="absolute inset-0 bg-linear-to-r from-blue-900/40 to-transparent" />

                <div className="blob blob-1" />
                <div className="blob blob-2" />

                <div className="relative z-10">
                    <Logo size={40} light />
                </div>

                <div className="relative z-10">
                    <h2 className="text-4xl font-bold leading-tight mb-8 drop-shadow">
                        Your voice.
                        <br />
                        Your city.
                        <br />
                        Fixed faster.
                    </h2>

                    <div
                        key={active}
                        className="fade-up bg-black/35 backdrop-blur-md border border-white/30 rounded-2xl p-5 max-w-sm"
                    >
                        <div className="flex items-center gap-3 mb-1">
                            <Icon />
                            <span className="text-lg font-semibold">
                                {slideTitle}
                            </span>
                        </div>

                        <p className="text-blue-50">{text}</p>
                    </div>

                    <div className="flex gap-2 mt-6">
                        {slides.map((_, i) => (
                            <button
                                key={i}
                                type="button"
                                aria-label={`Show slide ${i + 1}`}
                                onClick={() => setActive(i)}
                                className={`h-2 rounded-full transition-all ${
    i === active
        ? 'w-8 bg-white'
        : 'w-2 bg-white/50'
}`}
                            />
                        ))}
                    </div>
                </div>

                <p className="relative z-10 text-sm text-blue-100">
                    © 2026 Civic Grievance Portal
                </p>
            </div>

            {/* Form panel */}
            <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-gray-50">

                {/* Mobile logo */}
                <div className="md:hidden mb-6">
                    <Logo size={40} light={false} />
                </div>

                {/* Authentication form */}
                <div className="fade-up w-full max-w-md bg-white/90 backdrop-blur rounded-2xl shadow-xl p-8">

                    <h1 className="text-2xl font-bold text-gray-900">
                        {title}
                    </h1>

                    <p className="text-gray-500 mb-6">
                        {subtitle}
                    </p>

                    {children}
                </div>
            </div>
        </div>
    )
}