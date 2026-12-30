import { DEFAULT_CENTER, SERVICE_AREA } from '../config'

export function distanceKm(a, b) {
    const R = 6371
    const rad = (d) => (d * Math.PI) / 180
    const dLat = rad(b.lat - a.lat)
    const dLng = rad(b.lng - a.lng)
    const h =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2
    return 2 * R * Math.asin(Math.sqrt(h))
}

const CENTER = { lat: DEFAULT_CENTER[0], lng: DEFAULT_CENTER[1] }

export function isInsideServiceArea(point) {
    return distanceKm(CENTER, point) <= SERVICE_AREA.radiusKm
}

// Demo wards: four quarters around the centre. The real backend uses ward polygons.
export function wardFor(point) {
    const north = point.lat >= CENTER.lat
    const east = point.lng >= CENTER.lng
    if (north && east) return 'Ward 1 (North East)'
    if (north && !east) return 'Ward 2 (North West)'
    if (!north && east) return 'Ward 3 (South East)'
    return 'Ward 4 (South West)'
}