/**
 * 2026 - Day 6
 * https://adventofcode.com/2026/day/6
 */
import fs from 'fs'
import path from 'path'
const { log, clear } = console
clear()

type Instruction = [number, number]
type Input = Instruction[]
const useInput = (filename: 'input.test' | 'input'): Input =>
  fs
    .readFileSync(path.resolve(__dirname, filename), 'utf8')
    .trim()
    .split('\n')
    .map((e) => [
      parseInt(e.split('-')[0]),
      e
        .split('-')[1]
        .split(',')
        .map((e) => parseInt(e)),
    ])
    .map(([light, connectors]) =>
      (connectors as number[]).reduce((a, b) => [...a, [light, b]], []),
    )
    .flat()

const part1 = (input: Input) => {

  const buildAdj = (input: Input) => {
    const map = new Map<number, Set<number>>()
    for (let [a, b] of input) {
      if (!map.get(a)) map.set(a, new Set([b]))
      else map.get(a).add(b)
      // reverse the order and add
      if (!map.get(b)) map.set(b, new Set([a]))
      else map.get(b).add(a)
    }
    return map
  }

  const bfs = (adjs: Map<number, Set<number>>, starts: number[]) => {
    const queue = [...starts]
    const distances = new Map<number, number>(starts.map(e => [e, 0]))
    while (queue.length) {
      // FIFO first in first out, get the first of the queue
      const curr = queue.shift()
      for (let a of adjs.get(curr)) {
        if (distances.has(a)) continue
        // increment the distance from the curr
        distances.set(a, distances.get(curr) + 1)
        queue.push(a)
      }
    }
    return distances
  }
  const adjacents = buildAdj(input)
  const borders = [...adjacents.keys()].filter(k => adjacents.get(k).size === 2)
  return [...bfs(adjacents, borders).keys()].at(-1)
}
log(part1(useInput('input')))

const part2 = (input: Input) => {
  return input
}
part2(useInput('input.test'))
