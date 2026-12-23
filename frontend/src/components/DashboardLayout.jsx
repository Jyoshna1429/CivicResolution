import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { Drawer, IconButton, Avatar, Menu, MenuItem, Divider } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import DashboardOutlined from '@mui/icons-material/DashboardOutlined'
import ListAltOutlined from '@mui/icons-material/ListAltOutlined'
import AddCircleOutlined from '@mui/icons-material/AddCircleOutlined'
import PersonOutlined from '@mui/icons-material/PersonOutlined'
import Logout from '@mui/icons-material/Logout'
import Logo from './Logo'
import { useAuth } from '../context/AuthContext'

const nav = [
    { to: '/', label: 'Dashboard', Icon: DashboardOutlined },
    { to: '/complaints', label: 'My complaints', Icon: ListAltOutlined },
    { to: '/complaints/new', label: 'New complaint', Icon: AddCircleOutlined },
    { to: '/profile', label: 'Profile', Icon: PersonOutlined },
]

function SidebarContent({ onNavigate }) {
    return (
        <div className="h-full flex flex-col bg-linear-to-b from-indigo-950 via-indigo-900 to-violet-900 text-white p-5">
            <div className="mb-8 px-1">
                <Logo size={40} />
            </div>

            <nav className="flex flex-col gap-1">
                {nav.map(({ to, label, Icon }) => (
                    <NavLink
                        key={to}
                        to={to}
                        end
                        onClick={onNavigate}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                                isActive
                                    ? 'bg-white/20 font-semibold shadow-inner'
                                    : 'text-white/75 hover:bg-white/10 hover:text-white'
                            }`
                        }
                    >
                        <Icon fontSize="small" /> {label}
                    </NavLink>
                ))}
            </nav>

            <p className="mt-auto text-xs text-white/50">© 2026 Civic Grievance Portal</p>
        </div>
    )
}

export default function DashboardLayout() {
    const { user, logout } = useAuth()
    const [drawerOpen, setDrawerOpen] = useState(false)
    const [anchor, setAnchor] = useState(null)

    const initials = user.name
        .split(' ')
        .map((w) => w[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Desktop sidebar */}
            <aside className="hidden md:block fixed inset-y-0 left-0 w-64">
                <SidebarContent />
            </aside>

            {/* Mobile sidebar */}
            <Drawer
                open={drawerOpen}
                onClose={() => setDrawerOpen(false)}
                slotProps={{ paper: { sx: { width: 256 } } }}
            >
                <SidebarContent onNavigate={() => setDrawerOpen(false)} />
            </Drawer>

            <div className="md:ml-64">
                {/* Top bar */}
                <header className="sticky top-0 z-10 flex items-center justify-between h-16 px-4 md:px-8 bg-white/80 backdrop-blur border-b border-gray-200">
                    <div className="md:hidden">
                        <IconButton onClick={() => setDrawerOpen(true)} aria-label="Open menu">
                            <MenuIcon />
                        </IconButton>
                    </div>
                    <div className="hidden md:block text-gray-500 text-sm">Citizen portal</div>

                    <button
                        onClick={(e) => setAnchor(e.currentTarget)}
                        className="flex items-center gap-3 rounded-full pl-3 pr-1 py-1 hover:bg-gray-100 transition cursor-pointer"
                    >
            <span className="hidden sm:block text-sm text-right leading-tight">
              <span className="block font-semibold text-gray-900">{user.name}</span>
              <span className="block text-xs text-gray-500">{user.role}</span>
            </span>
                        <Avatar sx={{ bgcolor: '#7c3aed', width: 38, height: 38, fontSize: 15 }}>
                            {initials}
                        </Avatar>
                    </button>

                    <Menu anchorEl={anchor} open={!!anchor} onClose={() => setAnchor(null)}>
                        <MenuItem disabled sx={{ opacity: '1 !important', fontSize: 13 }}>
                            {user.email}
                        </MenuItem>
                        <Divider />
                        <MenuItem onClick={logout}>
                            <Logout fontSize="small" className="mr-2" /> Logout
                        </MenuItem>
                    </Menu>
                </header>

                <main className="p-4 md:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}