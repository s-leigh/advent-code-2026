import { test, describe } from "node:test"
import assert from "assert"
import { day02Part01, day02Part02 } from "../src/day02"
import fs from "fs"


const input = fs.readFileSync("./input/day02Input").toString()

describe("Day 02", () => {
    describe("Part 1", () => {
        test("Part 1 example 1", () => {
            const instructions = "obbvb"
            assert.strictEqual(day02Part01(instructions), 16)
        })
        test("Part 1 example 2", () => {
            const instructions = "roygbv"
            assert.strictEqual(day02Part01(instructions), 11)
        })
        test("Part 1 example 3", () => {
            const instructions = "vbgyor"
            assert.strictEqual(day02Part01(instructions), 30)
        })
        test("Part 1 example 4", () => {
            const instructions = "vvvvvv"
            assert.strictEqual(day02Part01(instructions), 35)
        })
        test("Part 1", () => {
            assert.strictEqual(day02Part01(input), 3963)
        })
    })
    describe("Part 2", () => {
        test("Part 2 example 1", () => {
            const instructions = "rybryb"
            assert.strictEqual(day02Part02(instructions), 32)
        })
        test("Part 2 example 2", () => {
            const instructions = "vrvbvg"
            assert.strictEqual(day02Part02(instructions), 33)
        })
        test("Part 2 example 3", () => {
            const instructions = "groovyyoyo"
            assert.strictEqual(day02Part02(instructions), 55)
        })
        test("Part 2 example 4", () => {
            const instructions = "roygbvroygbvroygbv"
            assert.strictEqual(day02Part02(instructions), 103)
        })
        test("Part 2", () => {
            assert.strictEqual(day02Part02(input), 6427)
        })
    })
})
