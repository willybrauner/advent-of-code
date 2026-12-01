/**
 * 2026 - Day 1
 * https://adventofcode.com/2026/day/1
 */
import fs from 'fs'
import path from 'path'
const { log, clear } = console
clear()

type Input = number[]
const useInput = (filename: 'input.test' | 'input'): Input =>
  fs.readFileSync(path.resolve(__dirname, filename), 'utf8')
    .split('\n')
    .filter(e => e)
    .map(e => Number(e))

const part1 = (input: Input) => {
  const obj= input
    .sort((a, b) => b - a)
    .reduce((a, b) => ({
      ...a, [b]: (a?.[b] || 0) + 1
    }), {})
  return (Object.entries(obj) as [string, number][])
    .sort((a, b) => b[1] - a[1])
    .filter((_, i) => i < 3)
    .reduce((a, b) => a * parseInt(b[0]), 1)
}
log(part1(useInput('input')))

const part2 = (input: Input) => {
  const obj= input
    .sort((a, b) => b - a)
    .reduce((a, b) => ({
      ...a, [b]: (a?.[b] || 0) + 1
    }), {})
  return (Object.entries(obj) as [string, number][])
    .sort((a, b) => a[1] - b[1])
     .filter((_, i) => i < 3)
    .reduce((a, b) => a * parseInt(b[0]), 1)
}
log(part2(useInput('input')))
