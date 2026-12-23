export const CATEGORIES = [
    { value: 'Roads', department: 'Public Works' },
    { value: 'Electricity', department: 'Electricity' },
    { value: 'Sanitation', department: 'Sanitation and Waste' },
    { value: 'Water', department: 'Water Supply' },
    { value: 'Drainage', department: 'Drainage' },
    { value: 'Parks', department: 'Parks and Gardens' },
    { value: 'Traffic', department: 'Traffic and Parking' },
    { value: 'Other', department: 'Public Works' },
]

export const DEPARTMENTS = [...new Set(CATEGORIES.map((c) => c.department))]
export const DEPARTMENT_FOR = Object.fromEntries(CATEGORIES.map((c) => [c.value, c.department]))

export const PRIORITIES = [
    { value: 'LOW', label: 'Low' },
    { value: 'MEDIUM', label: 'Medium' },
    { value: 'HIGH', label: 'High' },
]