
const PATH = ["r", "o", "y", "g", "b", "v"]

const countSteps = (instructions: string[]): number => {
    var currentPosition = "r"
    var steps = 0
    for (const instruction of instructions) {
        const instructionI = PATH.indexOf(instruction)
        const currentI = PATH.indexOf(currentPosition)
        if (instructionI === currentI) steps += 6
        else if (instructionI > currentI) steps += instructionI - currentI
        else steps += PATH.length - currentI + instructionI
        currentPosition = instruction
    }
    return steps
}


export const day02Part01 = (input: string): number => {
    const instructions = input.split("")
    return countSteps(instructions)
}

export const day02Part02 = (input: string): number => {
    const instructions = input.split("")
    const longestPossiblePath = ["r", "v", "b", "g", "y", "o"]
    const ordering: ({ [key: string]: number }) = {}
    for (var i = 0; i < longestPossiblePath.length; i++)
        ordering[longestPossiblePath[i]] = i;
    instructions.sort((a, b) =>
        (ordering[a] - ordering[b]) || a.localeCompare(b)
    )
    return countSteps(instructions)
}