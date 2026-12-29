const ALIVE = '#209cff'
const DEAD = '#0a0e31'

// The canvas: how many cells fit on it, and drawing them.
export class Field {
  constructor(canvas) {
    this.canvas = canvas
    this.context = canvas.getContext('2d')
    this.cellSize = 10
  }

  get columns() {
    return Math.max(1, Math.floor(this.canvas.clientWidth / this.cellSize))
  }

  get rows() {
    return Math.max(1, Math.floor(this.canvas.clientHeight / this.cellSize))
  }

  // The largest cell size at which a figure of this size fits.
  sizeFor(columns, rows) {
    return Math.floor(Math.min(this.canvas.clientWidth / columns, this.canvas.clientHeight / rows))
  }

  draw(life) {
    const { canvas, context, cellSize } = this
    const { clientWidth, clientHeight } = canvas
    const scale = window.devicePixelRatio
    canvas.width = Math.round(clientWidth * scale) // also clears the canvas
    canvas.height = Math.round(clientHeight * scale)

    context.scale(scale, scale)
    context.translate((clientWidth - life.columns * cellSize) / 2, (clientHeight - life.rows * cellSize) / 2)
    this.drawCells(life, 0, DEAD)
    this.drawCells(life, 1, ALIVE)
  }

  drawCells(life, state, color) {
    const { context, cellSize } = this
    const radius = Math.max(cellSize / 2 - 1, cellSize * 0.35)
    context.fillStyle = color
    context.beginPath()
    life.cells.forEach((cell, i) => {
      if (cell !== state) return
      const x = ((i % life.columns) + 0.5) * cellSize
      const y = (Math.floor(i / life.columns) + 0.5) * cellSize
      context.moveTo(x + radius, y)
      context.arc(x, y, radius, 0, Math.PI * 2)
    })
    context.fill()
  }
}
