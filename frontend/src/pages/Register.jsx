import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { TextField, Button, Alert, InputAdornment, CircularProgress } from '@mui/material'
import EmailOutlined from '@mui/icons-material/EmailOutlined'
import PersonOutlined from '@mui/icons-material/PersonOutlined'
import { useAuth } from '../context/AuthContext'
import AuthLayout from '../components/AuthLayout'
import PasswordField from '../components/PasswordField'

const icon = (Icon) => ({
    input: {
        startAdornment: (
            <InputAdornment position="start">
                <Icon fontSize="small" />
            </InputAdornment>
        ),
    },
})

export default function Register() {
    const { register } = useAuth()
    const navigate = useNavigate()
    const [form, setForm] = useState({
        name: '', email: '', password: '', confirmPassword: '',
    })
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    const onSubmit = async (e) => {
        e.preventDefault()
        setError('')

        if (form.password.length < 6) {
            return setError('Password must be at least 6 characters')
        }
        if (form.password !== form.confirmPassword) {
            return setError('Passwords do not match')
        }

        setLoading(true)
        try {
            const { name, email, password } = form
            await register({ name, email, password })
            navigate('/login')
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed')
        } finally {
            setLoading(false)
        }
    }

    return (
        <AuthLayout title="Create your account" subtitle="Start reporting civic issues today">
            <form onSubmit={onSubmit} className="flex flex-col gap-4">
                {error && <Alert severity="error">{error}</Alert>}

                <TextField label="Full name" name="name" value={form.name}
                           onChange={onChange} required slotProps={icon(PersonOutlined)} />
                <TextField label="Email" name="email" type="email" value={form.email}
                           onChange={onChange} required slotProps={icon(EmailOutlined)} />
                <PasswordField label="Password" name="password"
                               value={form.password} onChange={onChange} required />
                <PasswordField label="Confirm password" name="confirmPassword"
                               value={form.confirmPassword} onChange={onChange} required />

                <Button type="submit" variant="contained" size="large" disabled={loading}>
                    {loading ? <CircularProgress size={24} color="inherit" /> : 'Register'}
                </Button>

                <p className="text-sm text-center text-gray-600">
                    Already registered?{' '}
                    <Link to="/login" className="text-blue-600 font-medium hover:underline">
                        Sign in
                    </Link>
                </p>
            </form>
        </AuthLayout>
    )
}