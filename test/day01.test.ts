import { test, describe } from "node:test"
import assert from "assert"
import { day01Part01, day01Part02 } from "../src/day01"
import fs from "fs"

const SAMPLE_INPUT = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`

const input = fs.readFileSync("./input/day01Input").toString()

describe("Day 01", () => {
    test("Part 1 example", () => {
        assert.strictEqual(day01Part01(SAMPLE_INPUT), 186276)
    })

    test("Part 1", () => {
        console.log(input)
        assert.strictEqual(day01Part01(input), 65837772)
    })
    
    test("Part 2 example", () => {
        assert.strictEqual(day01Part02(SAMPLE_INPUT), 193050)
    })

    test("Part 2", () => {
        console.log(input)
        assert.strictEqual(day01Part02(input), 49776384)
    })
})
