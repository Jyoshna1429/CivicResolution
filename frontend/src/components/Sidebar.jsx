import { NavLink } from 'react-router-dom'
import DashboardOutlined from '@mui/icons-material/DashboardOutlined'
import ListAltOutlined from '@mui/icons-material/ListAltOutlined'
import AddCircleOutlined from '@mui/icons-material/AddCircleOutlined'
import Search from '@mui/icons-material/Search'
import NotificationsNone from '@mui/icons-material/NotificationsNone'
import MapOutlined from '@mui/icons-material/MapOutlined'
import HelpOutlined from '@mui/icons-material/HelpOutlined'
import PersonOutlined from '@mui/icons-material/PersonOutlined'

const nav = [
    { to: '/', label: 'Dashboard', Icon: DashboardOutlined },
    { to: '/complaints', label: 'My complaints', Icon: ListAltOutlined, count: 12 },
    { to: '/complaints/new', label: 'Report a problem', Icon: AddCircleOutlined },
    { to: '/track', label: 'Track complaint', Icon: Search },
    { to: '/notifications', label: 'Notifications', Icon: NotificationsNone, count: 3 },
    { to: '/map', label: 'Complaint map', Icon: MapOutlined },
    { to: '/help', label: 'Help & FAQs', Icon: HelpOutlined },
    { to: '/profile', label: 'Profile & settings', Icon: PersonOutlined },
]

export default function Sidebar({ onNavigate }) {
    return (
        <nav aria-label="Main menu" className="flex h-full min-h-full flex-col gap-1 bg-navy-700 p-3.5 pt-5 text-white">
            {nav.map(({ to, label, Icon, count }) => (
                <NavLink
                    key={to}
                    to={to}
                    end
                    onClick={onNavigate}
                    className={({ isActive }) =>
                        `flex items-center gap-3 rounded-[10px] px-3.5 py-3 text-[15px] no-underline text-white ${
                            isActive ? 'bg-white/15 font-bold' : 'font-medium hover:bg-white/10'
                        }`
                    }
                >
                    <Icon fontSize="small" />
                    <span className="flex-1">{label}</span>
                    {count && (
                        <span className="rounded-full bg-saffron-500 px-2 py-0.5 text-xs font-bold text-navy-700">{count}</span>
                    )}
                </NavLink>
            ))}

            <div className="mt-auto pt-10">
                <div className="rounded-xl bg-white/10 px-4 py-3.5 text-[13px] leading-relaxed">
                    <div className="mb-1 text-sm font-bold">Need help?</div>
                    <div>Helpline: [YOUR HELPLINE NUMBER]</div>
                    <div>[YOUR SUPPORT HOURS]</div>
                </div>
            </div>
        </nav>
    )
}