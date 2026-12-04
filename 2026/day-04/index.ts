/**
 * 2026 - Day 4
 * https://adventofcode.com/2026/day/4
 */
import fs from 'fs'
import path from 'path'
const { log, clear } = console
clear()

type Input = string[]
const useInput = (filename: 'input.test' | 'input'): Input =>
  fs.readFileSync(path.resolve(__dirname, filename), 'utf8').trim().split('\n')

const cost = (barcode: string): number => {
  // barcode length lopp
  for (let k = 1; k <= barcode.length; k++) {
    let ok = true

    // position in the barcode lopp
    for (let p = 0; p < k; p++) {
      let ref = null

      // inside a column at position p
      for (let i = p; i < barcode.length; i += k) {
        const code = barcode[i]
        if (code === '?') continue
        if (ref === null) ref = code
        else if (code !== ref) {
          ok = false
          break
        }
      }
    }
    if (ok) return k
  }
  return barcode.length
}

const part1 = (input: Input) => {
  return input.reduce((a, b) => a + cost(b), 0)
}
log(part1(useInput('input')))

const part2 = (input: Input) => {
  return cost(input.join(''))
}
log(part2(useInput('input')))
