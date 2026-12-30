import { useEffect, useMemo, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { Skeleton } from '@mui/material'
import { officerApi } from '../api'
import { DEFAULT_CENTER } from '../config'

const GROUPS = {
    NEW: { label: 'New', letter: 'N', color: '#B45309' },
    ACTIVE: { label: 'In progress', letter: 'A', color: '#1D4ED8' },
    VERIFY: { label: 'To verify', letter: 'V', color: '#0F766E' },
    DONE: { label: 'Resolved', letter: 'R', color: '#15803D' },
}

const groupOf = (s) =>
    s === 'NEW' ? 'NEW' : ['ASSIGNED', 'IN_PROGRESS'].includes(s) ? 'ACTIVE' : s === 'PROOF_SUBMITTED' ? 'VERIFY' : 'DONE'

const icons = Object.fromEntries(
    Object.entries(GROUPS).map(([key, g]) => [
        key,
        L.divIcon({
            className: '',
            html: `<div style="width:30px;height:30px;border-radius:50%;background:${g.color};border:3px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;color:#fff;font:700 13px sans-serif">${g.letter}</div>`,
            iconSize: [30, 30],
            iconAnchor: [15, 15],
        }),
    ])
)

const TILES = {
    map: { url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png', attribution: '&copy; OpenStreetMap contributors' },
    satellite: {
        url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        attribution: 'Esri, Maxar, Earthstar Geographics, CNES/Airbus DS, and the GIS User Community',
    },
}

export default function OfficerMap() {
    const [items, setItems] = useState(null)
    const [shown, setShown] = useState(new Set(Object.keys(GROUPS)))
    const [mode, setMode] = useState('satellite')

    useEffect(() => {
        officerApi.getQueue().then(setItems).catch(() => setItems([]))
    }, [])

    const counts = useMemo(() => {
        const c = { NEW: 0, ACTIVE: 0, VERIFY: 0, DONE: 0 }
        items?.forEach((t) => { c[groupOf(t.status)] += 1 })
        return c
    }, [items])

    const toggle = (key) =>
        setShown((prev) => {
            const next = new Set(prev)
            next.has(key) ? next.delete(key) : next.add(key)
            return next
        })

    const tiles = TILES[mode]

    return (
        <div className="mx-auto max-w-6xl">
            <h1 className="text-2xl font-bold text-navy-700">Ward map</h1>
            <p className="mb-4 mt-1 text-gray-600">All complaints in your ward. Tap a pin for details.</p>

            <div className="mb-3 flex flex-wrap items-center gap-2">
                {Object.entries(GROUPS).map(([key, g]) => (
                    <button
                        key={key}
                        type="button"
                        aria-pressed={shown.has(key)}
                        onClick={() => toggle(key)}
                        className={`min-h-10 cursor-pointer rounded-full border-[1.5px] px-4 text-[13px] font-semibold ${
                            shown.has(key) ? 'text-white' : 'bg-white text-gray-700'
                        }`}
                        style={{ borderColor: g.color, background: shown.has(key) ? g.color : undefined }}
                    >
                        {g.letter} · {g.label} ({counts[key]})
                    </button>
                ))}
                <div role="group" aria-label="Map type" className="ml-auto flex overflow-hidden rounded-lg border-[1.5px] border-navy-700">
                    {['map', 'satellite'].map((m) => (
                        <button
                            key={m}
                            type="button"
                            aria-pressed={mode === m}
                            onClick={() => setMode(m)}
                            className={`min-h-10 cursor-pointer px-3.5 text-[13px] font-semibold ${
                                mode === m ? 'bg-navy-700 text-white' : 'bg-white text-navy-700'
                            }`}
                        >
                            {m === 'map' ? 'Map' : 'Satellite'}
                        </button>
                    ))}
                </div>
            </div>

            {items === null ? (
                <Skeleton variant="rounded" height={480} />
            ) : (
                <div className="isolate overflow-hidden rounded-xl border border-slate-200">
                    <MapContainer center={DEFAULT_CENTER} zoom={14} scrollWheelZoom={false} style={{ height: 520, width: '100%' }}>
                        <TileLayer key={mode} url={tiles.url} attribution={tiles.attribution} maxZoom={19} />
                        {items
                            .filter((t) => shown.has(groupOf(t.status)))
                            .map((t) => (
                                <Marker key={t.id} position={[t.lat, t.lng]} icon={icons[groupOf(t.status)]}>
                                    <Popup>
                                        <strong>{t.id}</strong>
                                        <br />
                                        {t.title}
                                        <br />
                                        {GROUPS[groupOf(t.status)].label} · {t.priority.toLowerCase()} priority
                                    </Popup>
                                </Marker>
                            ))}
                    </MapContainer>
                </div>
            )}
        </div>
    )
}