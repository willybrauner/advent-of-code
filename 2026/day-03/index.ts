/**
 * 2026 - Day 3
 * https://adventofcode.com/2026/day/3
 */
import fs from 'fs'
import path from 'path'
const { log, clear } = console
clear()

type Coord = [number, number]
type Input = Coord[][]

// prettier-ignore
const useInput = (filename: 'input.test' | 'input'): Input =>
  fs.readFileSync(path.resolve(__dirname, filename), 'utf8')
    .trim()
    .split('\n')
    .map((e, y) => e.split('')
      .map((e, x) => e === '#' ? [y, x] : null)
  ) as Input

const getFlatInput = (input: Input): Coord[] =>
  input.map((e) => e.filter(Boolean)).flat()

/**
 * Part1
 */
// prettier-ignore
const part1 = (input: Input) => {
  const flatInput = getFlatInput(input)

  const getSquareCoords = ([y, x]: Coord, side = 1, max = input.length - 1): Coord[] => {
    if (x + side > max || y + side > max) return null
    return [
      [y, x],          [y, x + side],
      [y + side, x],   [y + side, x + side]
    ]
  }

  const isValidSquare = (coords: Coord[], pFlatInput: Coord[] = flatInput) : 1 | 0 => {
    const exists = []
    for (let i = 0; i < coords.length; i++)
      for (let y = 0; y < pFlatInput.length; y++)
        if (coords[i][0] === pFlatInput[y][0] && coords[i][1] === pFlatInput[y][1])
          exists.push(coords[i])
    return exists?.length === 4 ? 1 : 0
  }

  let squareCount = 0
  for (let y = 0; y < input.length; y++)
    for (let x = 0; x < input.length; x++)
      for (let s = 1; s < input.length; s++) {
        const squareCoord = getSquareCoords([y, x], s)
        if (!squareCoord) continue
        squareCount += isValidSquare(squareCoord)
      }

  return squareCount
}

log(part1(useInput('input.test')))

/**
 * Part 2
 */

// prettier-ignore
const part2 = (input: Input) => {
  const flatInput = getFlatInput(input)

  const getSquareCoords = ([y, x]: Coord, side = 1, max = input.length - 1): Coord[][] => {
    const isInGrid = ([cy, cx]: Coord) => cy >= 0 && cy <= max && cx >= 0 && cx <= max
    const squares: Coord[][] = []
    const dx = side
    for (let dy = 0; dy <= max; dy++) {
      const square: Coord[] = [
        [y, x],
        [y + dy, x + dx],
        [y + dx, x - dy],
        [y + dy + dx, x + dx - dy],
      ]
      if (square.every(isInGrid)) squares.push(square)
    }

    return squares
  }

  const isValidSquare = (coords: Coord[], pFlatInput: Coord[] = flatInput) : 1 | 0 => {
    const exists = []
    for (let i = 0; i < coords.length; i++)
      for (let y = 0; y < pFlatInput.length; y++)
        if (coords[i][0] === pFlatInput[y][0] && coords[i][1] === pFlatInput[y][1])
          exists.push(coords[i])
    return exists?.length === 4 ? 1 : 0
  }

  let squareCount = 0
  for (let y = 0; y < input.length; y++)
    for (let x = 0; x < input.length; x++)
      for (let s = 1; s < input.length; s++) {
        const squareCoords = getSquareCoords([y, x], s)
        if (!squareCoords) continue
        for (let squareCoord of squareCoords) {
          squareCount += isValidSquare(squareCoord)
        }
      }

  return squareCount
}

log(part2(useInput('input')))
