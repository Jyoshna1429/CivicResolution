export const HOME_FOR = {
    CITIZEN: '/',
    OFFICER: '/officer',
    WORKER: '/worker',
    ADMIN: '/admin',
}

export const homeFor = (role) => HOME_FOR[role] ?? '/'

export const ROLE_LABEL = {
    CITIZEN: 'Citizen',
    OFFICER: 'Officer',
    WORKER: 'Field worker',
    ADMIN: 'Administrator',
}

// Menu items for each staff role. We add more as the pages get built.
export const STAFF_NAV = {
    OFFICER: [
        { to: '/officer', label: 'Complaint queue' },
        { to: '/officer/workers', label: 'Workers' },
        { to: '/officer/map', label: 'Ward map' },
        { to: '/officer/profile', label: 'Profile' },
    ],
    WORKER: [
        { to: '/worker', label: 'My tasks' },
        { to: '/worker/done', label: 'Completed' },
        { to: '/worker/profile', label: 'Profile' },
    ],
    ADMIN: [{ to: '/admin', label: 'Overview' }],
}
