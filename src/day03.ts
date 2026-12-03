import {CoOrds, splitInputIntoLines} from "./common"

const squares = (currentTree: CoOrds, trees: Map<number, number[]>): number => {
    console.log(`currentTree: ${JSON.stringify(currentTree)}`)
    const bottomLeftCandidates = trees.get(currentTree.x)?.filter(n => n > currentTree.y)
    console.log(`bottomLeftCandidates: ${bottomLeftCandidates}`)
    let numSquares = 0
    if (!bottomLeftCandidates || bottomLeftCandidates.length === 0) return numSquares
    bottomLeftCandidates.forEach(n => {
        const sideLength = n - currentTree.y
        console.log(`sideLength: ${sideLength}`)
        const rightSideCandidates = trees.get(currentTree.x + sideLength)
        console.log(`rightSideCandidates: ${rightSideCandidates}`)
        if (!!rightSideCandidates && rightSideCandidates.includes(currentTree.y) && rightSideCandidates.includes(currentTree.y + sideLength)) numSquares++
    })
    return numSquares
}


export const day03Part01 = (input: string): number => {
    const rows = splitInputIntoLines(input)
    const trees: CoOrds[] = rows.map((row, y) =>
        row.split("").map((e, x) =>
            (e === "#") ? {x, y} : ""
        )
    ).flat().filterNotEmpty() as CoOrds[]
    console.log(trees)

    const indexedByX = trees.reduce((acc: Map<number, number[]>, {x, y}) => {
        acc.setOrAdd(x, y)
        return acc
    }, new Map<number, number[]>())
    console.log(indexedByX)

    return trees.map(t => squares(t, indexedByX)).sum()
}
