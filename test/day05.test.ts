import { day05Part01, day05Part02, fetchOperation } from "../src/day05"
import { describe, test } from "node:test"
import assert from "assert"
import fs from "fs"

const input = fs.readFileSync("./input/day05Input").toString()

describe("Day 05", () => {
    describe("Button tests", () => {
        test("digit", () => {
            const operation = fetchOperation("8")
            assert.strictEqual(operation("0", "8"), "8")
        })
        test("*", () => {
            const operation = fetchOperation("*8")
            assert.strictEqual(operation("2", "*8"), "16")
        })
        test("/", () => {
            const operation = fetchOperation("/2")
            assert.strictEqual(operation("16", "/2"), "8")
        })
        test("->", () => {
            const operation = fetchOperation("0->8")
            assert.strictEqual(operation("0", "0->8"), "8")
        })
        test("oct", () => {
            const operation = fetchOperation("oct")
            assert.strictEqual(operation("8", "oct"), "10")
        })
        test("bksp", () => {
            const operation = fetchOperation("bksp")
            assert.strictEqual(operation("37", "bksp"), "3")
            assert.strictEqual(operation("3", "bksp"), "0")
        })
    })
    describe("Part 1", () => {
        test("Part 1 example", () => {
            assert.strictEqual(day05Part01("[9] [*9] [/2] [1->9] [oct] [bksp]"), 4268)
        })

        test("Part 1", () => {
            assert.strictEqual(day05Part01(input), 26902)
        })
    })

    describe("Part 2", () => {
        test("Part 2 example", () => {
            assert.strictEqual(day05Part02(""), -1)
        })

        test("Part 2", () => {
            assert.strictEqual(day05Part02(input), -1)
        })
    })
})
