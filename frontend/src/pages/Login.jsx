import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { TextField, Button, Alert, InputAdornment, CircularProgress } from '@mui/material'
import EmailOutlined from '@mui/icons-material/EmailOutlined'
import { useAuth } from '../context/AuthContext'
import AuthLayout from '../components/AuthLayout'
import PasswordField from '../components/PasswordField'
import { homeFor } from '../constants/roles'

export default function Login() {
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
            const user = await login({ ...form, audience: 'citizen' })
            navigate(homeFor(user.role))
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed')
        } finally {
            setLoading(false)
        }
    }

    return (
        <AuthLayout title="Welcome back" subtitle="Sign in to your account">
            <form onSubmit={onSubmit} className="flex flex-col gap-4">
                {error && <Alert severity="error">{error}</Alert>}

                <TextField
                    label="Email" name="email" type="email"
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
                <PasswordField
                    label="Password" name="password"
                    value={form.password} onChange={onChange} required
                />

                <Button type="submit" variant="contained" size="large" disabled={loading}>
                    {loading ? <CircularProgress size={24} color="inherit" /> : 'Sign in'}
                </Button>

                <p className="text-center text-sm text-gray-600">
                    New here?{' '}
                    <Link to="/register" className="font-medium text-navy-700 hover:underline">
                        Create an account
                    </Link>
                </p>
                <p className="text-center text-sm text-gray-600">
                    Government staff?{' '}
                    <Link to="/staff/login" className="font-medium text-navy-700 hover:underline">
                        Staff sign-in
                    </Link>
                </p>
            </form>
        </AuthLayout>
    )
}