import { useNavigate } from 'react-router-dom'
import { Avatar } from '@mui/material'
import { useAuth } from '../context/AuthContext'

function Row({ term, children }) {
    return (
        <div className="flex flex-wrap gap-x-6 gap-y-1 border-t border-slate-200 py-3 first:border-t-0">
            <dt className="w-40 text-sm font-semibold text-gray-600">{term}</dt>
            <dd className="text-[15px] text-gray-900">{children || 'Not provided'}</dd>
        </div>
    )
}

export default function Profile() {
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const name = user?.name || user?.fullName || 'Citizen'

    const signOut = () => {
        logout()
        navigate('/login')
    }

    return (
        <div className="mx-auto max-w-3xl">
            <h1 className="mb-5 text-2xl font-bold text-navy-700">My profile</h1>

            <section className="rounded-xl border border-slate-200 bg-white px-5 py-[18px]">
                <div className="mb-4 flex items-center gap-4">
                    <Avatar sx={{ width: 56, height: 56, bgcolor: 'primary.main', fontWeight: 700 }}>
                        {name.charAt(0).toUpperCase()}
                    </Avatar>
                    <div>
                        <div className="text-lg font-bold text-gray-900">{name}</div>
                        <div className="text-sm text-gray-600">Citizen account</div>
                    </div>
                </div>
                <dl className="m-0">
                    <Row term="Name">{name}</Row>
                    <Row term="Email">{user?.email}</Row>
                    <Row term="Phone">{user?.phone}</Row>
                    <Row term="Role">{user?.role || 'CITIZEN'}</Row>
                </dl>
                <p className="mb-0 mt-4 text-[13px] text-gray-600">
                    Editing your details will be available once the backend is connected.
                </p>
            </section>

            <button
                type="button"
                onClick={signOut}
                className="mt-5 min-h-11 cursor-pointer rounded-lg border-[1.5px] border-navy-700 bg-white px-5 text-sm font-semibold text-navy-700"
            >
                Sign out
            </button>
        </div>
    )
}