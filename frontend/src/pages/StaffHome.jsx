import { useAuth } from '../context/AuthContext.jsx'
import { ROLE_LABEL } from '../constants/roles.js'

export default function StaffHome() {
    const { user } = useAuth()
    return (
        <div className="mx-auto max-w-3xl">
            <h1 className="text-2xl font-bold text-navy-700">Welcome, {user.name}</h1>
            <p className="mb-5 mt-1 text-gray-600">{ROLE_LABEL[user.role]} dashboard. The real screens are coming next.</p>
            <dl className="grid gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:grid-cols-3">
                <div><dt className="text-xs font-semibold uppercase text-gray-600">Role</dt><dd>{ROLE_LABEL[user.role]}</dd></div>
                <div><dt className="text-xs font-semibold uppercase text-gray-600">Department</dt><dd>{user.department ?? 'All departments'}</dd></div>
                <div><dt className="text-xs font-semibold uppercase text-gray-600">Ward</dt><dd>{user.ward ?? 'All wards'}</dd></div>
            </dl>
        </div>
    )
}