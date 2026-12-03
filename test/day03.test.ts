import {describe, test} from "node:test"
import assert from "assert"
import {day03Part01} from "../src/day03"
import fs from "fs";

const input = fs.readFileSync("./input/day03Input").toString()

describe("Day 03", () => {
    describe("Part 1", () => {
        test("Part 1 example 1", () => {
            const map = `#...#
.....
.....
.....
#...#`
            assert.strictEqual(day03Part01(map), 1)
        })
        test("Part 1 example 2", () => {
            const map = `.#..#
.....
.....
.#..#
.....`
            assert.strictEqual(day03Part01(map), 1)
        })
        test("Part 1 example 3", () => {
            const map = `.....
.....
.##..
.##..
.....`
            assert.strictEqual(day03Part01(map), 1)
        })
        test("Part 1 example 4", () => {
            const map = `#.###
.##.#
##.##
.#.#.
.##.#`
            assert.strictEqual(day03Part01(map), 1)
        })
        test("Part 1 example 5", () => {
            const map = `#..#
.##.
.##.
#..#`
            assert.strictEqual(day03Part01(map), 2)
        })
        test("Part 1 example 6", () => {
            const map = `#...#
.....
..#.#
.....
#.#.#`
            assert.strictEqual(day03Part01(map), 2)
        })
        test("Part 1 example 7", () => {
            const map = `#...#..
.......
..#...#
.......
#...#..
.......
..#...#`
            assert.strictEqual(day03Part01(map), 2)
        })
        test("Part 1 example 8", () => {
            const map = `.##..
.##.#
.....
#.##.
..##.`
            assert.strictEqual(day03Part01(map), 2)
        })
        test("Part 1 example 9", () => {
            const map = `#.#.#
.....
#.#.#
.....
#.#.#`
            assert.strictEqual(day03Part01(map), 5)
        })
        test("Part 1 example 10", () => {
            const map = `#####
#####
#####
#####
#####`
            assert.strictEqual(day03Part01(map), 30)
        })
        test("Part 1", () => {
            assert.strictEqual(day03Part01(input), 292)
        })
    })
})
