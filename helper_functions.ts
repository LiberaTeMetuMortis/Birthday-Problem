
export function createPepoleGroup(size: number): number[] {
    const birthdays: number[] = []
    for (let i = 0; i < size; i++) {
        birthdays.push(Math.floor(Math.random()*365)+1)
    }
    return birthdays
}

export function hasDuplicates<T>(array: T[]): boolean {
    const set = new Set(array);
    return set.size !== array.length
}