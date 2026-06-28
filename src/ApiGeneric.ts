interface ApiResponse<T> {
    status: string,
    data: T,
    timeStamp: Date,
}

type User = {
    id: number,
    name: string,
    email?: string,
}

type Product = {
    id: number,
    price: number,
}

const userResponse: ApiResponse<User> = {
    status: 'abc',
    data: {id: 1, name: 'John', email: 'idk'},
    timeStamp: new Date('2026-06-29'),
}

const productResponse: ApiResponse<User> = {
    status: 'cba',
    data: {id: 1, name: 'Doe', email: 'ik'},
    timeStamp: new Date('2026-05-29'),
}