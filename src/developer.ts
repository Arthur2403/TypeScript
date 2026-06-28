interface Person {
    name: string
}
interface Employee {
    salary: number
    department: string
}

type Developer = Person & Employee & {skills: string}

const seniour: Developer = {name: 'John', salary: 1, department: 'work', skills: 'none'}