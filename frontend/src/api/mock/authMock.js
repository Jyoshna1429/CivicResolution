const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms))

const load = () => JSON.parse(localStorage.getItem('mock_users') || '[]')
const save = (users) => localStorage.setItem('mock_users', JSON.stringify(users))

// Demo staff accounts. In the real system an admin creates these.
const STAFF = [
    { id: 'staff-1', name: 'Rakesh Sharma', email: 'officer@civic.test', password: 'Officer@123', role: 'OFFICER', department: 'Public Works', ward: 'Ward 1 (North East)' },
    { id: 'staff-2', name: 'Anil Das', email: 'worker@civic.test', password: 'Worker@123', role: 'WORKER', department: 'Public Works', ward: 'Ward 1 (North East)' },
    { id: 'staff-3', name: 'Meera Nair', email: 'admin@civic.test', password: 'Admin@123', role: 'ADMIN' },
]

export const mockAuthApi = {
    async register({ name, email, password }) {
        await delay()
        const users = load()
        if ([...STAFF, ...users].find((u) => u.email === email)) {
            throw { response: { status: 409, data: { message: 'Email already registered' } } }
        }
        users.push({ id: Date.now(), name, email, password, role: 'CITIZEN' })
        save(users)
        return { message: 'Registered successfully' }
    },

    async login({ email, password, audience = 'citizen' }) {
        await delay()
        const found = [...STAFF, ...load()].find((u) => u.email === email && u.password === password)
        if (!found) {
            throw { response: { status: 401, data: { message: 'Invalid email or password' } } }
        }
        if (audience === 'staff' && found.role === 'CITIZEN') {
            throw { response: { status: 403, data: { message: 'This sign-in is for staff. Citizens, please use the main sign-in page.' } } }
        }
        if (audience === 'citizen' && found.role !== 'CITIZEN') {
            throw { response: { status: 403, data: { message: 'Staff accounts must sign in from the staff sign-in page.' } } }
        }
        const { password: _pw, ...user } = found
        return { token: 'mock-token-' + found.id, user }
    },
}