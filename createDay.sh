#!/bin/bash

day=$1
if [ -z ${day} ]; then echo "Must provide day" && exit 1; fi

touch input/day${day}Input
touch src/day${day}.ts
touch test/day${day}.test.ts

cat > src/day${day}.ts <<EOF
import { splitInputIntoLines } from "./common"

export const day${day}Part01 = (input: string): number => {
  return -1
}

export const day${day}Part02 = (input: string): number => {
  return -1
}
EOF

cat > test/day${day}.test.ts <<EOF
import { day${day}Part01, day${day}Part02 } from "../src/day${day}"
import { describe, test } from "node:test"
import assert from "assert"
import fs from "fs"

const input = fs.readFileSync("./input/day${day}Input").toString()

describe("Day ${day}", () => {
    describe("Part 1", () => {
        test("Part 1 example 1", () => {
            assert.strictEqual(day${day}Part01(""), -2)
        })

        test("Part 1", () => {
            assert.strictEqual(day${day}Part01(input), -2)
        })
    })
    
    describe("Part 2", () => {
        test("Part 2 example 1", () => {
            assert.strictEqual(day${day}Part02(""), -2)
        })

        test("Part 2", () => {
            assert.strictEqual(day${day}Part02(input), -2)
        })
    })
})
EOF