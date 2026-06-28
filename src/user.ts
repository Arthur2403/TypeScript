interface User {
    id: number
    username: string
    isActive: boolean
    email?: string
}

const admin: User = { id: 1, username: 'Admin', isActive: true, email: 'abc'}