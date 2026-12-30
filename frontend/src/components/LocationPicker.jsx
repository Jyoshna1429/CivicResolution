import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, useMap, useMapEvents } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { DEFAULT_CENTER } from '../config'
import { SERVICE_AREA } from '../config'
import { isInsideServiceArea } from '../utils/geo'
const TILES = {
    map: { url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png', attribution: '&copy; OpenStreetMap contributors' },
    satellite: {
        url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        attribution: 'Esri, Maxar, Earthstar Geographics, CNES/Airbus DS, and the GIS User Community',
    },
}

const target = L.divIcon({
    className: '',
    html: '<div style="width:28px;height:28px;box-sizing:border-box;border-radius:50%;background:#FF9933;border:4px solid #0F2A6B;box-shadow:0 1px 4px rgba(0,0,0,.6)"></div>',
    iconSize: [28, 28],
    iconAnchor: [14, 14],
})

function ClickHandler({ onChange }) {
    useMapEvents({ click: (e) => onChange({ lat: e.latlng.lat, lng: e.latlng.lng }) })
    return null
}

function FlyTo({ point }) {
    const map = useMap()
    useEffect(() => {
        if (point) map.flyTo([point.lat, point.lng], 18)
    }, [point, map])
    return null
}

export default function LocationPicker({ value, onChange }) {
    const [mode, setMode] = useState('satellite')
    const [fly, setFly] = useState(null)
    const [note, setNote] = useState('')

    const locate = () => {
        setNote('')
        navigator.geolocation?.getCurrentPosition(
            (p) => {
                const v = { lat: p.coords.latitude, lng: p.coords.longitude }
                onChange(v)
                setFly(v)
            },
            () => setNote('We could not get your location. Tap the map to set it instead.'),
            { timeout: 8000 }
        )
    }

    const tiles = TILES[mode]

    return (
        <div>
            <div className="mb-3 flex flex-wrap items-center gap-2.5">
                <button
                    type="button"
                    onClick={locate}
                    className="min-h-10 cursor-pointer rounded-lg bg-navy-700 px-4 text-sm font-semibold text-white"
                >
                    Use my current location
                </button>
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
                <span className="text-[13px] text-gray-600">
                      {value ? `Selected: ${value.lat.toFixed(5)}, ${value.lng.toFixed(5)}` : 'Or tap the map to drop a pin'}
                    {value && (
                        isInsideServiceArea(value)
                            ? <strong className="ml-2 text-green-800">✓ Inside {SERVICE_AREA.name}</strong>
                            : <strong className="ml-2 text-red-800">Outside {SERVICE_AREA.name}</strong>
                    )}
               </span>
            </div>
            {note && <p role="status" className="mb-2 text-[13px] text-amber-800">{note}</p>}

            <div className="isolate overflow-hidden rounded-[10px]">
                <MapContainer center={DEFAULT_CENTER} zoom={16} scrollWheelZoom={false} style={{ height: 340, width: '100%' }}>
                    <TileLayer key={mode} url={tiles.url} attribution={tiles.attribution} maxZoom={19} />
                    <ClickHandler onChange={onChange} />
                    <FlyTo point={fly} />
                    {value && <Marker position={[value.lat, value.lng]} icon={target} />}
                </MapContainer>
            </div>
        </div>
    )
}