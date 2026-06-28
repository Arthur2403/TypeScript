function wrapInArray<T>(value: T): T[]{
    return Array(value)
}

const test: number[] = wrapInArray(5)