import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { Drawer, IconButton } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import Logout from '@mui/icons-material/Logout'
import Logo from './Logo'
import { useAuth } from '../context/AuthContext'
import { ROLE_LABEL, STAFF_NAV } from '../constants/roles'

function Nav({ items, onNavigate }) {
    return (
        <nav aria-label="Main menu" className="flex h-full min-h-full flex-col gap-1 bg-navy-700 p-3.5 pt-5 text-white">
            <div className="mb-4 px-2"><Logo light /></div>
            {items.map(({ to, label }) => (
                <NavLink
                    key={to}
                    to={to}
                    end
                    onClick={onNavigate}
                    className={({ isActive }) =>
                        `rounded-[10px] px-3.5 py-3 text-[15px] no-underline text-white ${
                            isActive ? 'bg-white/15 font-bold' : 'font-medium hover:bg-white/10'
                        }`
                    }
                >
                    {label}
                </NavLink>
            ))}
        </nav>
    )
}

export default function StaffLayout() {
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const [open, setOpen] = useState(false)
    const items = STAFF_NAV[user.role] ?? []

    const signOut = () => {
        logout()
        navigate('/staff/login')
    }

    return (
        <div className="min-h-screen bg-navy-50">
            <div aria-hidden="true" className="h-1 bg-linear-to-r from-saffron-500 via-white to-green-700" />
            <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 md:px-8">
                <div className="flex items-center gap-2">
                    <div className="md:hidden">
                        <IconButton onClick={() => setOpen(true)} aria-label="Open menu"><MenuIcon /></IconButton>
                    </div>
                    <span className="text-sm font-semibold text-navy-700">
            {ROLE_LABEL[user.role]} portal
                        {user.department ? ` · ${user.department}` : ''}
          </span>
                </div>
                <div className="flex items-center gap-4">
                    <span className="hidden text-sm text-gray-700 sm:block">{user.name}</span>
                    <button
                        type="button"
                        onClick={signOut}
                        className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg border-[1.5px] border-navy-700 bg-white px-3.5 text-sm font-semibold text-navy-700"
                    >
                        <Logout fontSize="small" /> Sign out
                    </button>
                </div>
            </header>

            <div className="flex">
                <aside className="hidden w-64 shrink-0 md:block"><Nav items={items} /></aside>
                <Drawer open={open} onClose={() => setOpen(false)} slotProps={{ paper: { sx: { width: 256 } } }}>
                    <Nav items={items} onNavigate={() => setOpen(false)} />
                </Drawer>
                <main id="main" className="min-w-0 flex-1 p-4 md:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}