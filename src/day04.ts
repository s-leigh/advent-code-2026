import { splitInputIntoLines } from "./common"


export const day04Part01 = (input: string): number =>
    splitInputIntoLines(input).reduce((total, barcode) => total + periodicity(barcode), 0)

export const day04Part02 = (input: string): number => periodicity(input.replace(/\n/g, ""))

const periodicity = (barcode: string): number => {
    for (let chunkSize = 1; chunkSize <= barcode.length; chunkSize++) {
        const chunks = splitIntoChunks(barcode, chunkSize)
        if (allTheSame(chunks)) return chunkSize
    }
    return 0
}

const allTheSame = (chunks: string[]): boolean => {
    for (let i = 0; i < chunks[0].length; i++) {
        const knownColours = new Set(chunks.map(chunk => chunk[i]).filter(colour => colour !== undefined && colour !== "?"))
        if (knownColours.size > 1) return false
    }
    return true
}

const splitIntoChunks = (string: string, chunkSize: number, arr: Array<string> = []): string[] => {
    const out: string[] = []
    for (let i = 0; i < string.length; i += chunkSize) {
        out.push(string.slice(i, i + chunkSize));
    }
    return out;
}
