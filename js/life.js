// Conway's Game of Life on a limited field: everything outside it is dead.
// This file knows nothing about the page.
export class Life {
  constructor(columns, rows) {
    this.columns = columns
    this.rows = rows
    this.clear()
  }

  clear() {
    this.cells = new Uint8Array(this.columns * this.rows)
    this.generation = 0
  }

  get population() {
    return this.cells.reduce((sum, cell) => sum + cell, 0)
  }

  contains(x, y) {
    return x >= 0 && y >= 0 && x < this.columns && y < this.rows
  }

  isAlive(x, y) {
    return this.contains(x, y) && this.cells[y * this.columns + x] === 1
  }

  revive(x, y) {
    if (this.contains(x, y)) this.cells[y * this.columns + x] = 1
  }

  // density is the share of living cells, from 0 to 1
  randomize(density) {
    this.clear()
    this.cells.forEach((_, i) => {
      this.cells[i] = Math.random() < density ? 1 : 0
    })
  }

  // Puts a figure from patterns.js in the middle of an empty field.
  place(pattern) {
    this.clear()
    const left = Math.floor((this.columns - pattern[0].length) / 2)
    const top = Math.floor((this.rows - pattern.length) / 2)
    pattern.forEach((row, y) => {
      Array.from(row).forEach((cell, x) => {
        if (cell === 'O') this.revive(left + x, top + y)
      })
    })
  }

  // Changes the size of the field and keeps its middle in place.
  resize(columns, rows) {
    const old = { cells: this.cells, columns: this.columns, rows: this.rows }
    const left = Math.floor((columns - old.columns) / 2)
    const top = Math.floor((rows - old.rows) / 2)
    this.columns = columns
    this.rows = rows
    this.cells = new Uint8Array(columns * rows)
    old.cells.forEach((cell, i) => {
      if (cell) this.revive(left + (i % old.columns), top + Math.floor(i / old.columns))
    })
  }

  countNeighbours() {
    const neighbours = new Uint8Array(this.cells.length)
    this.cells.forEach((cell, i) => {
      if (!cell) return
      const column = i % this.columns
      const row = Math.floor(i / this.columns)
      for (let y = row - 1; y <= row + 1; y++) {
        for (let x = column - 1; x <= column + 1; x++) {
          const self = x === column && y === row
          if (!self && this.contains(x, y)) neighbours[y * this.columns + x]++
        }
      }
    })
    return neighbours
  }

  step() {
    const neighbours = this.countNeighbours()
    this.cells = this.cells.map((cell, i) => {
      return neighbours[i] === 3 || (cell && neighbours[i] === 2) ? 1 : 0
    })
    this.generation++
  }
}
