import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './routes/ProtectedRoute'
import DashboardLayout from './components/DashboardLayout'
import StaffLayout from './components/StaffLayout'
import Login from './pages/Login'
import Register from './pages/Register'
import StaffLogin from './pages/StaffLogin'
import StaffHome from './pages/StaffHome'
import Dashboard from './pages/Dashboard'
import ReportComplaint from './pages/ReportComplaint'
import MyComplaints from './pages/MyComplaints'
import ComplaintDetails from './pages/ComplaintDetails'
import Notifications from './pages/Notifications'
import ComplaintsMap from './pages/ComplaintsMap'
import Help from './pages/Help'
import Profile from './pages/Profile'
import OfficerDashboard from './pages/OfficerDashboard'
import WorkerTasks from './pages/WorkerTasks'
import WorkerTaskDetail from './pages/WorkerTaskDetail'
import OfficerWorkers from './pages/OfficerWorkers'
import OfficerMap from './pages/OfficerMap'
import StaffProfile from './pages/StaffProfile'
const staffGuard = (role, children) => (
    <ProtectedRoute roles={[role]} loginPath="/staff/login">
        {children}
    </ProtectedRoute>
)

export default function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Toaster position="top-right" />
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/staff/login" element={<StaffLogin />} />

                    {/* Citizen */}
                    <Route
                        element={
                            <ProtectedRoute roles={['CITIZEN']}>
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

                    {/* Officer */}
                    <Route element={staffGuard('OFFICER', <StaffLayout />)}>
                        <Route path="/officer" element={<OfficerDashboard />} />
                        <Route path="/officer/workers" element={<OfficerWorkers />} />
                        <Route path="/officer/map" element={<OfficerMap />} />
                        <Route path="/officer/profile" element={<StaffProfile />} />
                    </Route>

                    {/* Field worker */}
                    <Route element={staffGuard('WORKER', <StaffLayout />)}>
                        <Route path="/worker" element={<WorkerTasks mode="open" />} />
                        <Route path="/worker/done" element={<WorkerTasks mode="done" />} />
                        <Route path="/worker/tasks/:id" element={<WorkerTaskDetail />} />
                        <Route path="/worker/profile" element={<StaffProfile />} />
                    </Route>

                    {/* Admin */}
                    <Route element={staffGuard('ADMIN', <StaffLayout />)}>
                        <Route path="/admin" element={<StaffHome />} />
                    </Route>

                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    )
}