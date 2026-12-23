import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Avatar, Badge, IconButton, Menu, MenuItem, Divider } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import NotificationsNone from '@mui/icons-material/NotificationsNone'
import Logout from '@mui/icons-material/Logout'
import Logo from './Logo'
import { useAuth } from '../context/AuthContext'

export default function AppHeader({ onMenuClick }) {
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const [trackId, setTrackId] = useState('')
    const [anchor, setAnchor] = useState(null)

    const initials = user.name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()
    const role = user.role.charAt(0) + user.role.slice(1).toLowerCase()

    const onTrack = (e) => {
        e.preventDefault()
        if (trackId.trim()) navigate(`/track/${encodeURIComponent(trackId.trim())}`)
    }

    return (
        <header className="bg-white border-b border-gray-200 px-4 md:px-8 py-3.5 flex flex-wrap items-center gap-x-6 gap-y-4">
            <div className="md:hidden">
                <IconButton aria-label="Open menu" onClick={onMenuClick}><MenuIcon /></IconButton>
            </div>

            <Logo />

            <form onSubmit={onTrack} className="flex-1 basis-80 max-w-[540px] md:ml-auto flex flex-col gap-1">
                <label htmlFor="track-id" className="text-xs font-semibold text-slate-700">
                    Track a complaint by its ID
                </label>
                <div className="flex gap-2">
                    <input
                        id="track-id"
                        value={trackId}
                        onChange={(e) => setTrackId(e.target.value)}
                        placeholder="e.g. CVC-2026-004218"
                        className="h-[42px] min-w-0 flex-1 rounded-lg border-[1.5px] border-slate-400 px-3 text-sm"
                    />
                    <button type="submit" className="h-[42px] rounded-lg bg-navy-700 px-[18px] text-sm font-semibold text-white cursor-pointer">
                        Track
                    </button>
                </div>
            </form>

            <div className="flex items-center gap-3 ml-auto md:ml-0">
                <IconButton aria-label="Notifications, 3 unread" sx={{ border: '1px solid #CBD5E1', width: 44, height: 44 }}>
                    <Badge badgeContent={3} color="error">
                        <NotificationsNone color="primary" />
                    </Badge>
                </IconButton>

                <button
                    type="button"
                    onClick={(e) => setAnchor(e.currentTarget)}
                    className="flex items-center gap-2.5 rounded-full border border-slate-300 bg-white py-1 pl-1 pr-3.5 text-left cursor-pointer"
                >
                    <Avatar sx={{ bgcolor: '#0F2A6B', width: 38, height: 38, fontSize: 14, fontWeight: 700 }}>{initials}</Avatar>
                    <span className="hidden sm:block leading-tight">
            <span className="block text-sm font-semibold text-gray-800">{user.name}</span>
            <span className="block text-xs text-gray-600">{role}</span>
          </span>
                </button>

                <Menu anchorEl={anchor} open={!!anchor} onClose={() => setAnchor(null)}>
                    <MenuItem disabled sx={{ opacity: '1 !important', fontSize: 13 }}>{user.email}</MenuItem>
                    <Divider />
                    <MenuItem onClick={logout}><Logout fontSize="small" className="mr-2" /> Logout</MenuItem>
                </Menu>
            </div>
        </header>
    )
}