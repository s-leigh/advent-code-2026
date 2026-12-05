import { describe, test } from "node:test"
import assert from "assert"
import { day04Part01, day04Part02 } from "../src/day04"
import fs from "fs"

const input = fs.readFileSync("./input/day04Input").toString()

describe("Day 04", () => {
    describe("Part 1", () => {
        test("Part 1 example 1", () => {
            assert.strictEqual(day04Part01("rgbrgbrgbr"), 3)
        })
        test("Part 1 example 2", () => {
            assert.strictEqual(day04Part01("?rv"), 2)
        })
        test("Part 1 example 3", () => {
            assert.strictEqual(day04Part01("o??v???y"), 5)
        })
        test("Part 1 example 4", () => {
            assert.strictEqual(day04Part01("??bg?v??"), 4)
        })
        test("Part 1 example 5", () => {
            assert.strictEqual(day04Part01("??b?????"), 1)
        })
        test("Part 1 example 6", () => {
            assert.strictEqual(day04Part01("???"), 1)
        })
        test("Part 1", () => {
            assert.strictEqual(day04Part01(input), 8039)
        })
    })
    describe("Part 2", () => {
        test("Part 2 example 1", () => {
            assert.strictEqual(day04Part02("rro???g?g?????r???????g???yy?v?o???vb?g???y??v?or????r?o????????r??v?r"), 16)
        })
        test("Part 2", () => {
            assert.strictEqual(day04Part02(input), 1765)
        })
    })
})
