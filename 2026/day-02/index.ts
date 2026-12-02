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
  let distance = 0
  const findDistance = (inputColor: string) => {
    let colorIndex = 0
    while (true) {
      distance++
      colorIndex = distance % COLORS.length
      if (inputColor === COLORS[colorIndex]) break
    }
  }
  for (let i = 0; i < input.length; i++) findDistance(input[i])
  return distance
}
part1(useInput('input'))

const part2 = (input: Input) => {
  const getArranged = (input: Input, newInput: string[] = []) => {
    let selected = { distance: null, instruction: null }

    const findDistance = (inputColor: string) => {
      let distance = 0
      let colorIndex = 0
      while (true) {
        distance++
        colorIndex = distance % COLORS.length
        if (inputColor === COLORS[colorIndex]) {
          return distance
        }
      }
    }

    for (let j = 0; j < input.length; j++) {
      const dist = findDistance(input[j])
      if (selected.distance < dist) {
        selected.distance = dist
        selected.instruction = input[j]
      }
    }
    const instructionIndex = input.indexOf(selected.instruction)
    let removed = null
    if (instructionIndex > -1) {
      removed = input.splice(instructionIndex, 1)
    }
    const newInputt = [...newInput, ...removed]
    if (input.length === 0) {
      return newInputt
    } else return getArranged(input, newInputt)
  }
  const arranged = getArranged(input)

  let distance = 0
  for (let i = 0; i < arranged.length; i++) {
    let colorIndex = 0
    while (true) {
      distance++
      colorIndex = distance % COLORS.length
      if (arranged[i] === COLORS[colorIndex]) {
        break
      }
    }
  }
  return distance
}
log(part2(useInput('input')))
