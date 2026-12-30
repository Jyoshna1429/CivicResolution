
import NotificationsCard from '../components/NotificationsCard'

export default function Notifications() {
    return (
        <div className="mx-auto max-w-3xl">
            <h1 className="text-2xl font-bold text-navy-700">
                Notifications
            </h1>

            <p className="mb-5 mt-1 text-gray-600">
                Updates on your complaints appear here.
            </p>

            <NotificationsCard />
        </div>
    )
}
