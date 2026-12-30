import { useAuth } from '../context/AuthContext'
import { ROLE_LABEL } from '../constants/roles'

function Row({ term, children }) {
    return (
        <div className="flex flex-wrap gap-x-6 gap-y-1 border-t border-slate-200 py-3 first:border-t-0">
            <dt className="w-40 text-sm font-semibold text-gray-600">{term}</dt>
            <dd className="text-[15px] text-gray-900">{children || 'Not provided'}</dd>
        </div>
    )
}

export default function StaffProfile() {
    const { user } = useAuth()
    return (
        <div className="mx-auto max-w-3xl">
            <h1 className="mb-5 text-2xl font-bold text-navy-700">My profile</h1>
            <section className="rounded-xl border border-slate-200 bg-white px-5 py-[18px]">
                <dl className="m-0">
                    <Row term="Name">{user.name}</Row>
                    <Row term="Official email">{user.email}</Row>
                    <Row term="Role">{ROLE_LABEL[user.role]}</Row>
                    <Row term="Department">{user.department}</Row>
                    <Row term="Ward">{user.ward}</Row>
                </dl>
                <p className="mb-0 mt-4 text-[13px] text-gray-600">
                    Staff details are managed by your administrator.
                </p>
            </section>
        </div>
    )
}