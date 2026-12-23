import NearbyComplaintsCard from '../components/NearbyComplaintsCard'

export default function ComplaintsMap() {
    return (
        <div className="mx-auto max-w-6xl">
            <h1 className="text-2xl font-bold text-navy-700">Complaints near you</h1>
            <p className="mb-5 mt-1 text-gray-600">
                See what others have reported around you. Switch to satellite view for a closer look.
            </p>
            <NearbyComplaintsCard />
        </div>
    )
}