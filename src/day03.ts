import {CoOrds, splitInputIntoLines} from "./common"

const squares = (currentTree: CoOrds, trees: Map<number, number[]>): number => {
    const bottomLeftCandidates = trees.get(currentTree.x)?.filter(n => n > currentTree.y)
    let numSquares = 0
    if (!bottomLeftCandidates || bottomLeftCandidates.length === 0) return numSquares
    bottomLeftCandidates.forEach(n => {
        const sideLength = n - currentTree.y
        const rightSideCandidates = trees.get(currentTree.x + sideLength)
        if (!!rightSideCandidates && rightSideCandidates.includes(currentTree.y) && rightSideCandidates.includes(currentTree.y + sideLength)) numSquares++
    })
    return numSquares
}

const rotatedSquares = (currentIndex: number, trees: CoOrds[], indexedByX: Map<number, number[]>): number => {
    const currentTree = trees[currentIndex]
    let numSquares = 0
    for (let candidateIndex = currentIndex + 1; candidateIndex < trees.length; candidateIndex++) {
        const {x: candidateX, y: candidateY} = trees[candidateIndex]
        const dx = candidateX - currentTree.x
        const dy = candidateY - currentTree.y
        const c3: CoOrds = {x: currentTree.x - dy, y: currentTree.y + dx}
        const c4: CoOrds = {x: candidateX - dy, y: candidateY + dx}
        const canonical = c3.y < currentTree.y || (c3.y === currentTree.y && c3.x < currentTree.x)
        if (canonical && indexedByX.get(c3.x)?.includes(c3.y) && indexedByX.get(c4.x)?.includes(c4.y)) numSquares++
    }
    return numSquares
}

const inputToCoOrds = (input: string): CoOrds[] =>
    splitInputIntoLines(input).map((row, y) =>
        row.split("").map((e, x) =>
            (e === "#") ? {x, y} : ""
        )
    ).flat().filterNotEmpty() as CoOrds[]

const indexTreesByX = (trees: CoOrds[]): Map<number, number[]> =>
    trees.reduce((acc: Map<number, number[]>, {x, y}) => {
        acc.setOrAdd(x, y)
        return acc
    }, new Map<number, number[]>())

export const day03Part01 = (input: string): number => {
    const trees = inputToCoOrds(input)
    const indexedByX = indexTreesByX(trees)
    return trees.map(t => squares(t, indexedByX)).sum()
}

export const day03Part02 = (input: string): number => {
    const trees = inputToCoOrds(input)
    const indexedByX = indexTreesByX(trees)
    return trees.map((_, index) => rotatedSquares(index, trees, indexedByX)).sum()
}
