import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { homeFor } from '../constants/roles'

export default function ProtectedRoute({ roles, loginPath = '/login', children }) {
    const { user } = useAuth()
    const location = useLocation()

    if (!user) return <Navigate to={loginPath} state={{ from: location }} replace />

    const role = user.role || 'CITIZEN'
    if (roles && !roles.includes(role)) return <Navigate to={homeFor(role)} replace />

    return children
}