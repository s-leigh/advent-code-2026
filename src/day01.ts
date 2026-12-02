import { splitInputIntoLines } from "./common"

type Inventory = {
    [key: string]: number
}

const parseInput = (input: string): Inventory => 
    splitInputIntoLines(input).reduce((acc: Inventory, curr: string) => {
        acc[curr] = (acc[curr] || 0) + 1
        return acc
    }, {})

export const day01Part01 = (input: string): number => {
    const inventory = parseInput(input)
    const topThree = Object.entries(inventory).sort((a, b) => b[1] - a[1]).slice(0, 3)
    return topThree.map(([key]) => parseInt(key)).product()
}

export const day01Part02 = (input: string): number => {
    const inventory = parseInput(input)
    const bottomThree = Object.entries(inventory).sort((a, b) => a[1] - b[1]).slice(0, 3)
    return bottomThree.map(([key]) => parseInt(key)).product()
}
