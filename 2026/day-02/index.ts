/**
 * 2026 - Day 2
 * https://adventofcode.com/2026/day/2
 */
import fs from 'fs'
import path from 'path'
const { log, clear } = console
clear()

type Input = string[]
const useInput = (filename: 'input.test' | 'input'): Input =>
  fs.readFileSync(path.resolve(__dirname, filename), 'utf8').trim().split('')

const COLORS = 'roygbv'.split('')
const part1 = (input: Input) => {
  let index = 0
  const findDistance = (inputColor: string) => {
    let match = false
    let colorIndex = 0
    while (!match) {
      index++
      colorIndex = index % COLORS.length
      const currentColor = COLORS[colorIndex]
      if (inputColor === currentColor) match = true
    }
  }

  for (let i = 0; i < input.length; i++) findDistance(input[i])
  return index
}
log(part1(useInput('input')))

const part2 = (input: Input) => {
  return input
}
part2(useInput('input.test'))
