import { MapContainer, TileLayer, Marker } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const pin = L.divIcon({
    className: '',
    html: '<div style="width:28px;height:28px;box-sizing:border-box;border-radius:50%;background:#FF9933;border:4px solid #0F2A6B;box-shadow:0 1px 4px rgba(0,0,0,.6)"></div>',
    iconSize: [28, 28],
    iconAnchor: [14, 14],
})

export default function TaskMap({ lat, lng }) {
    return (
        <div>
            <div className="isolate overflow-hidden rounded-[10px]">
                <MapContainer center={[lat, lng]} zoom={17} scrollWheelZoom={false} style={{ height: 240, width: '100%' }}>
                    <TileLayer
                        url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                        attribution="Esri, Maxar, Earthstar Geographics, CNES/Airbus DS, and the GIS User Community"
                        maxZoom={19}
                    />
                    <Marker position={[lat, lng]} icon={pin} />
                </MapContainer>
            </div>
            <a
                href={`https://www.google.com/maps/search/?api=1&query=${lat},${lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-12 items-center rounded-[10px] border-[1.5px] border-navy-700 bg-white px-5 text-[15px] font-semibold text-navy-700 no-underline"
            >
                Get directions (opens Google Maps)
            </a>
        </div>
    )
}