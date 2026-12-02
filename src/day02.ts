
const PATH = ["r", "o", "y", "g", "b", "v"]

const countSteps = (instructions: string[], currentPosition: string = "r", steps: number = 0): number => {
    if (instructions.length === 0) return steps
    const instruction = instructions[0]
    const instructionI = PATH.indexOf(instruction)
    const currentI = PATH.indexOf(currentPosition)

    let stepDelta
    if (instructionI === currentI) stepDelta = 6
    else if (instructionI > currentI) stepDelta = instructionI - currentI
    else stepDelta = PATH.length - currentI + instructionI

    return countSteps(instructions.slice(1), instruction, steps + stepDelta)
}

export const day02Part01 = (input: string): number => {
    const instructions = input.split("")
    return countSteps(instructions)
}

export const day02Part02 = (input: string): number => {
    const instructions = input.split("")
    const longestPossiblePath = ["r", "v", "b", "g", "y", "o"]
    const ordering: ({ [key: string]: number }) = {}
    for (let i = 0; i < longestPossiblePath.length; i++)
        ordering[longestPossiblePath[i]] = i
    instructions.sort((a, b) => (ordering[a] - ordering[b]) || a.localeCompare(b))
    return countSteps(instructions)
}
