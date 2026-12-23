import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './routes/ProtectedRoute'
import DashboardLayout from './components/DashboardLayout'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import ReportComplaint from './pages/ReportComplaint'
import MyComplaints from './pages/MyComplaints'
import ComplaintDetails from './pages/ComplaintDetails'
import Notifications from './pages/Notifications'
import ComplaintsMap from './pages/ComplaintsMap'
import Help from './pages/Help'
import Profile from './pages/Profile'

export default function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Toaster position="top-right" />
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    <Route
                        element={
                            <ProtectedRoute>
                                <DashboardLayout />
                            </ProtectedRoute>
                        }
                    >
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/complaints" element={<MyComplaints />} />
                        <Route path="/complaints/new" element={<ReportComplaint />} />
                        <Route path="/complaints/:id" element={<ComplaintDetails />} />
                        <Route path="/track" element={<Navigate to="/complaints" replace />} />
                        <Route path="/track/:id" element={<ComplaintDetails />} />
                        <Route path="/notifications" element={<Notifications />} />
                        <Route path="/map" element={<ComplaintsMap />} />
                        <Route path="/help" element={<Help />} />
                        <Route path="/profile" element={<Profile />} />
                    </Route>

                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    )
}