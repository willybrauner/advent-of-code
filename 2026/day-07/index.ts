/**
 * 2026 - Day 7
 * https://adventofcode.com/2026/day/7
 */
import fs from 'fs'
import path from 'path'
const { log, clear } = console
clear()

type Input = string[]
const useInput = (filename: 'input.test' | 'input'): Input =>
  fs.readFileSync(path.resolve(__dirname, filename), 'utf8').trim().split('\n')

type MaxiMap = Map<string, Props>

type Props = {
  type: 'between' | 'is' | 'from'
  from?: string
  between?: [string, string]
  coords?: number[]
}

const part1 = (input: Input) => {
  const superMap = input.reduce((acc, e) => {
    if (e.includes('is at')) {
      const [location, ...rest] = e.split(' ')
      const [a, b] = rest
        .find((e) => e.includes(','))
        .split(',')
        .map((e) => parseInt(e))
      acc.set(location, {
        type: 'is',
        coords: [a, b],
      })
    }

    if (e.includes('from')) {
      const [location, ...rest] = e.split(' ')
      const [a, b] = rest
        .find((e) => e.includes(','))
        .split(',')
        .map((e) => parseInt(e))
      acc.set(location, {
        from: rest.at(-1),
        type: 'from',
        coords: [a, b],
      })
    }

    if (e.includes('between')) {
      const [location, ...rest] = e.split(' ')
      acc.set(location, {
        type: 'between',
        between: [rest.at(-3), rest.at(-1)],
      })
    }

    return acc
  }, new Map<string, Props>())

  const rec = (maxiMap: MaxiMap) => {
    for (let [location, { from, type, coords, between }] of maxiMap) {
      if (maxiMap.get('SHOVEL')?.type === 'is') return maxiMap

      if (type === 'is') continue

      if (type === 'from') {
        const fromEntry = maxiMap.get(from)
        if (fromEntry?.type === 'is') {
          maxiMap.set(location, {
            type: 'is',
            coords: fromEntry.coords.map((e, i) => coords[i] + e),
          })
        }
      }

      if (type === 'between') {
        const entryA = maxiMap.get(between[0])
        const entryB = maxiMap.get(between[1])
        if ([entryA, entryB].every((e) => e?.type === 'is')) {
          maxiMap.set(location, {
            type: 'is',
            coords: new Array(entryA.coords.length)
              .fill(null)
              .reduce(
                (a, _, i) => [
                  ...a,
                  Math.abs((entryA.coords[i] + entryB.coords[i]) / 2),
                ],
                [],
              ),
          })
        }
      }
    }

    if ([...maxiMap].every((e) => e[1].type === 'is')) {
      return maxiMap
    }

    return rec(maxiMap)
  }

  return rec(superMap).get('SHOVEL').coords.join(',')
}
log(part1(useInput('input')))

const part2 = (input: Input) => {
  return input
}
part2(useInput('input.test'))
