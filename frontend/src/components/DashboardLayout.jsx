import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Drawer } from '@mui/material'
import UtilityBar from './UtilityBar'
import AppHeader from './AppHeader'
import Sidebar from './Sidebar'

export default function DashboardLayout() {
    const [open, setOpen] = useState(false)

    return (
        <div className="min-h-screen bg-navy-50">
            <div aria-hidden="true" className="h-1 bg-linear-to-r from-saffron-500 via-white to-green-700" />
            <UtilityBar />
            <AppHeader onMenuClick={() => setOpen(true)} />

            <div className="flex">
                <aside className="hidden w-64 shrink-0 md:block">
                    <Sidebar />
                </aside>

                <Drawer open={open} onClose={() => setOpen(false)} slotProps={{ paper: { sx: { width: 256 } } }}>
                    <Sidebar onNavigate={() => setOpen(false)} />
                </Drawer>

                <main id="main" className="min-w-0 flex-1 p-4 md:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}