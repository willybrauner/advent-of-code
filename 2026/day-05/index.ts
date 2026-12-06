/**
 * 2026 - Day 5
 * https://adventofcode.com/2026/day/5
 */
import fs from 'fs'
import path from 'path'
const { log, clear } = console
clear()

type Input = string[]
const useInput = (filename: 'input.test' | 'input'): Input =>
  fs
    .readFileSync(path.resolve(__dirname, filename), 'utf8')
    .trim()
    .split(' ')
    .map((e) => e.slice(1, e.length - 1))

const calc = (value: number, button: string): number => {
  if (button === 'oct') {
    return parseInt(value.toString(8))
  }
  if (button === 'bksp') {
    const s = value.toString()
    return s.length <= 1 ? 0 : parseInt(s.slice(0, -1))
  }
  if (button.startsWith('*')) {
    return value * parseInt(button.slice(1))
  }
  if (button.startsWith('/')) {
    return Math.floor(value / parseInt(button.slice(1)))
  }
  if (button.includes('->')) {
    const [a, b] = button.split('->')
    return parseInt(value.toString().split(a).join(b))
  }
  return value === 0 ? parseInt(button) : parseInt(value.toString() + button)
}

// get all possibilities
const sequences = (n: number, depth: number) => {
  const out = []
  const rec = (seq: number[]): void => {
    if (seq.length > 0) out.push([...seq])
    if (seq.length === depth) return
    for (let i = 0; i < n; i++) {
      rec([...seq, i])
    }
  }
  rec([])
  return out
}

const part1 = (input: Input) => {
  const values = new Set([0])
  for (const seq of sequences(input.length, 3))
    values.add(seq.reduce((v, i) => calc(v, input[i]), 0))
  return [...values].reduce((a, n) => a + n, 0)
}
log(part1(useInput('input')))

const part2 = (input: Input) => {
  const visited = new Set([0])
  const rec = (v: number) => {
    for (let button of input) {
      const newValue = calc(v, button)
      if (newValue <= 9999 && !visited.has(newValue)) {
        visited.add(newValue)
        rec(newValue)
      }
    }
  }
  rec(0)
  return [...visited].reduce((a, b) => a + b, 0)
}
log(part2(useInput('input')))
