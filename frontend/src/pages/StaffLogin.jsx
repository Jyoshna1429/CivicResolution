import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { TextField, Button, Alert, InputAdornment, CircularProgress } from '@mui/material'
import EmailOutlined from '@mui/icons-material/EmailOutlined'
import { useAuth } from '../context/AuthContext'
import PasswordField from '../components/PasswordField'
import Logo from '../components/Logo'
import { homeFor } from '../constants/roles'

const SHOW_DEMO = import.meta.env.VITE_USE_MOCK === 'true'

export default function StaffLogin() {
    const { login } = useAuth()
    const navigate = useNavigate()
    const [form, setForm] = useState({ email: '', password: '' })
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    const onSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)
        try {
            const user = await login({ ...form, audience: 'staff' })
            navigate(homeFor(user.role))
        } catch (err) {
            setError(err.response?.data?.message || 'Sign-in failed')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-navy-950 p-4">
            <main id="main" className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
                <Logo />
                <h1 className="mt-6 text-2xl font-bold text-navy-700">Staff sign-in</h1>
                <p className="mb-6 mt-1 text-sm text-gray-600">
                    For officers, field workers and administrators.
                </p>

                <form onSubmit={onSubmit} className="flex flex-col gap-4">
                    {error && <Alert severity="error">{error}</Alert>}

                    <TextField
                        label="Official email" name="email" type="email"
                        value={form.email} onChange={onChange} required
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <EmailOutlined fontSize="small" />
                                    </InputAdornment>
                                ),
                            },
                        }}
                    />
                    <PasswordField label="Password" name="password" value={form.password} onChange={onChange} required />

                    <Button type="submit" variant="contained" size="large" disabled={loading}>
                        {loading ? <CircularProgress size={24} color="inherit" /> : 'Sign in'}
                    </Button>
                </form>

                {SHOW_DEMO && (
                    <div className="mt-6 rounded-lg bg-slate-100 p-3.5 text-xs leading-relaxed text-gray-700">
                        <div className="mb-1 font-bold">Demo accounts (mock mode only)</div>
                        <div>officer@civic.test / Officer@123</div>
                        <div>worker@civic.test / Worker@123</div>
                        <div>admin@civic.test / Admin@123</div>
                    </div>
                )}

                <p className="mt-6 text-center text-sm text-gray-600">
                    Citizen?{' '}
                    <Link to="/login" className="font-medium text-navy-700 hover:underline">
                        Sign in here
                    </Link>
                </p>
            </main>
        </div>
    )
}