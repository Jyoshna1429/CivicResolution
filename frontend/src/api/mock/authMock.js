const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms))

const load = () => JSON.parse(localStorage.getItem('mock_users') || '[]')
const save = (users) => localStorage.setItem('mock_users', JSON.stringify(users))

export const mockAuthApi = {
    async register({ name, email, password }) {
        await delay()
        const users = load()
        if (users.find((u) => u.email === email)) {
            throw { response: { status: 409, data: { message: 'Email already registered' } } }
        }
        users.push({ id: Date.now(), name, email, password, role: 'CITIZEN' })
        save(users)
        return { message: 'Registered successfully' }
    },

    async login({ email, password }) {
        await delay()
        const found = load().find((u) => u.email === email && u.password === password)
        if (!found) {
            throw { response: { status: 401, data: { message: 'Invalid email or password' } } }
        }
        const { password: _pw, ...user } = found
        return { token: 'mock-token-' + found.id, user }
    },
}