import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Life } from '../js/life.js'
import { PATTERNS } from '../js/patterns.js'

const rowsOf = (name) => PATTERNS.find((pattern) => pattern.name === name).rows

function start(name, columns, rows) {
  const life = new Life(columns, rows)
  life.place(rowsOf(name))
  return life
}

function run(life, generations) {
  for (let i = 0; i < generations; i++) life.step()
  return life
}

// Living cells as "x,y", so that fields are easy to compare.
function living(life, dx = 0, dy = 0) {
  const cells = []
  for (let y = 0; y < life.rows; y++) {
    for (let x = 0; x < life.columns; x++) {
      if (life.isAlive(x, y)) cells.push(`${x + dx},${y + dy}`)
    }
  }
  return cells.sort()
}

test('a block never changes', () => {
  const life = new Life(6, 6)
  life.place(['OO', 'OO'])
  const before = living(life)
  assert.deepEqual(living(run(life, 5)), before)
})

test('oscillators repeat after their period and not earlier', () => {
  const periods = { Blinker: 2, Beacon: 2, Bipole: 2, 'By flops': 2, 101: 5, "Beluchenko's p51": 51, '92P156': 156 }
  for (const [name, period] of Object.entries(periods)) {
    const life = start(name, 80, 80)
    const before = living(life).join(' ')
    let repeated = 0
    do {
      life.step()
      repeated++
    } while (living(life).join(' ') !== before && repeated <= period)
    assert.equal(repeated, period, name)
  }
})

test('a glider moves one cell diagonally in 4 generations', () => {
  const life = start('Glider', 20, 20)
  const moved = living(life, 1, 1)
  assert.deepEqual(living(run(life, 4)), moved)
})

test('the Gosper gun fires a glider every 30 generations', () => {
  const life = run(start('Gosper glider gun', 120, 120), 30)
  const before = life.population
  assert.equal(run(life, 30).population, before + 5)
})

test('cells outside the field are dead', () => {
  const life = new Life(3, 1)
  life.place(['OOO'])
  assert.equal(run(life, 1).population, 1)
})

test('resizing keeps the figure in the middle', () => {
  const life = start('Glider', 9, 9)
  life.resize(21, 15)
  assert.deepEqual(living(life), living(start('Glider', 21, 15)))
})

test('a new figure starts from generation 0', () => {
  const life = run(start('Glider', 9, 9), 3)
  life.place(rowsOf('Blinker'))
  assert.equal(life.generation, 0)
  assert.equal(life.population, 3)
})

test('every row of a figure has the same length', () => {
  for (const { name, rows } of PATTERNS) {
    assert.ok(rows.every((row) => row.length === rows[0].length && /^[O.]+$/.test(row)), name)
  }
})
