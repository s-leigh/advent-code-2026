export const day05Part01 = (input: string): number => {
    const buttons = input.trim().split(/\s+/).filter(Boolean)
    const results = new Set<number>([0])
    for (const combination of allPossibleCombinations(buttons, 3)) {
        results.add(applyOperations(combination))
    }
    return Array.from(results).reduce((sum, value) => sum + value, 0)
}

export const day05Part02 = (input: string): number => {
    return -1
}

const applyOperations = (operations: string[], display: string = "0"): number => {
    let currentDisplay = display

    for (const button of operations) {
        const op = button.slice(1, -1)
        currentDisplay = fetchOperation(op)(currentDisplay, op)
    }

    return parseInt(currentDisplay, 10)
}

const operations: { [key: string]: (display: string, input: string) => string } = {
    "\\d+": (display, input) => display === "0" ? input : display + input,
    "\\*\\d+": (display, input) => (parseInt(display) * parseInt(input.slice(1))).toString(),
    "\\/\\d+": (display, input) => (Math.floor(parseInt(display) / parseInt(input.slice(1)))).toString(),
    "\\d+\\-\\>\\d+": (display, input) => {
        const [from, to] = input.split("->")
        return display.replace(new RegExp(from, "g"), to)
    },
    "oct": (display, _) => parseInt(display).toString(8),
    "bksp": (display, _) => display.length <= 1 ? "0" : display.slice(0, -1)
}

export const fetchOperation = (op: string) => {
    const match = Object.entries(operations).find(([pattern]) =>
        new RegExp(`^(?:${pattern})$`).test(op)
    )
    if (!match) {
        throw new Error(`Unknown operation: ${op}`)
    }
    const [, apply] = match
    return apply
}

const allPossibleCombinations = (buttons: string[], groupSize: number): string[][] => {
    if (!Number.isInteger(groupSize) || groupSize <= 0) {
        return []
    }

    const combinations: string[][] = []
    const currentCombination: string[] = []

    const buildCombinations = () => {
        if (currentCombination.length >= groupSize) {
            return
        }

        for (const button of buttons) {
            currentCombination.push(button)
            combinations.push([...currentCombination])
            buildCombinations()
            currentCombination.pop()
        }
    }

    buildCombinations()
    return combinations
}
