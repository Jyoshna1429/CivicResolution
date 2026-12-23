import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { MapContainer, TileLayer, Marker, Popup, CircleMarker } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { complaintApi } from '../api'
import { DEFAULT_CENTER } from '../config'
import StatusChip from './StatusChip'

const STATUS = {
    PENDING: { letter: 'P', label: 'Pending', bg: '#FDE68A', fg: '#92400E', chip: 'bg-amber-100 text-amber-800' },
    IN_PROGRESS: { letter: 'I', label: 'In progress', bg: '#BFDBFE', fg: '#1E40AF', chip: 'bg-blue-100 text-blue-800' },
    RESOLVED: { letter: 'R', label: 'Resolved', bg: '#BBF7D0', fg: '#166534', chip: 'bg-green-100 text-green-800' },
}

const icons = Object.fromEntries(
    Object.entries(STATUS).map(([key, s]) => [
        key,
        L.divIcon({
            className: '',
            html: `<div style="width:30px;height:30px;box-sizing:border-box;border-radius:50%;background:${s.bg};border:2px solid ${s.fg};color:${s.fg};font:700 13px/26px 'Noto Sans',sans-serif;text-align:center;box-shadow:0 1px 4px rgba(0,0,0,.55)">${s.letter}</div>`,
            iconSize: [30, 30],
            iconAnchor: [15, 15],
            popupAnchor: [0, -16],
        }),
    ])
)

const TILES = {
    map: {
        url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
        attribution: '&copy; OpenStreetMap contributors',
    },
    satellite: {
        url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        attribution: 'Esri, Maxar, Earthstar Geographics, CNES/Airbus DS, and the GIS User Community',
    },
}

export default function NearbyComplaintsCard() {
    const [mode, setMode] = useState('satellite')
    const [center, setCenter] = useState(DEFAULT_CENTER)
    const [located, setLocated] = useState(false)
    const [pins, setPins] = useState([])

    useEffect(() => {
        navigator.geolocation?.getCurrentPosition(
            (p) => {
                setCenter([p.coords.latitude, p.coords.longitude])
                setLocated(true)
            },
            () => {},
            { timeout: 6000 }
        )
    }, [])

    useEffect(() => {
        complaintApi.getNearby({ lat: center[0], lng: center[1], radiusKm: 2 }).then(setPins)
    }, [center])

    const count = (status) => pins.filter((p) => p.status === status).length
    const tiles = TILES[mode]

    return (
        <section className="min-w-0 flex-[999_1_560px] rounded-xl border border-slate-200 bg-white px-5 py-[18px]">
            <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                <div>
                    <h2 className="text-lg font-bold text-navy-700">Complaints near you</h2>
                    <p className="mt-0.5 text-[13px] text-gray-600">
                        Within 2 km · {pins.length} reports{!located && ' · demo location'}
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <div role="group" aria-label="Map type" className="flex overflow-hidden rounded-lg border-[1.5px] border-navy-700">
                        {['map', 'satellite'].map((m) => (
                            <button
                                key={m}
                                type="button"
                                aria-pressed={mode === m}
                                onClick={() => setMode(m)}
                                className={`min-h-9 cursor-pointer px-3.5 text-[13px] font-semibold ${
                                    mode === m ? 'bg-navy-700 text-white' : 'bg-white text-navy-700'
                                }`}
                            >
                                {m === 'map' ? 'Map' : 'Satellite'}
                            </button>
                        ))}
                    </div>
                    <Link
                        to="/map"
                        className="inline-flex min-h-9 items-center whitespace-nowrap rounded-lg border-[1.5px] border-navy-700 px-3 text-[13px] font-semibold text-navy-700 no-underline"
                    >
                        Open full map
                    </Link>
                </div>
            </div>

            <p className="sr-only">
                {pins.length} complaints within 2 km: {count('PENDING')} pending, {count('IN_PROGRESS')} in progress,{' '}
                {count('RESOLVED')} resolved.
            </p>

            <div className="isolate overflow-hidden rounded-[10px]">
                <MapContainer
                    key={center.join(',')}
                    center={center}
                    zoom={16}
                    scrollWheelZoom={false}
                    style={{ height: 320, width: '100%' }}
                >
                    <TileLayer key={mode} url={tiles.url} attribution={tiles.attribution} maxZoom={19} />

                    <CircleMarker
                        center={center}
                        radius={8}
                        pathOptions={{ color: '#FFFFFF', weight: 3, fillColor: '#0F2A6B', fillOpacity: 1 }}
                    >
                        <Popup>You are here</Popup>
                    </CircleMarker>

                    {pins.map((p) => (
                        <Marker key={p.id} position={[p.lat, p.lng]} icon={icons[p.status]} title={p.title}>
                            <Popup>
                                <div className="flex flex-col gap-1">
                                    <strong>{p.title}</strong>
                                    <span className="text-xs text-gray-600">{p.id} · {p.category}</span>
                                    <StatusChip status={p.status} />
                                </div>
                            </Popup>
                        </Marker>
                    ))}
                </MapContainer>
            </div>

            <div className="mt-3 flex flex-wrap gap-3.5 text-[13px] text-slate-700">
                {Object.entries(STATUS).map(([key, s]) => (
                    <span key={key} className="flex items-center gap-1.5">
            <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${s.chip}`}>{s.letter}</span>
                        {s.label} ({count(key)})
          </span>
                ))}
            </div>
        </section>
    )
}