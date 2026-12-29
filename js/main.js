import { Field } from './field.js'
import { Life } from './life.js'
import { PATTERNS } from './patterns.js'

const RANDOM_DENSITY = 0.15

const get = (id) => document.getElementById(id)
const stage = get('stage')
const playButton = get('play')
const sizeInput = get('size')
const speedInput = get('speed')
const patternSelect = get('pattern')

const field = new Field(get('field'))
const life = new Life(field.columns, field.rows)
let timer = null

function render() {
  field.draw(life)
  get('population').textContent = life.population
  get('generation').textContent = life.generation
}

function tick() {
  life.step()
  render()
  timer = setTimeout(tick, 1000 / speedInput.value)
}

function play() {
  playButton.setAttribute('aria-label', 'Pause')
  playButton.classList.add('is-playing')
  tick()
}

function pause() {
  playButton.setAttribute('aria-label', 'Play')
  playButton.classList.remove('is-playing')
  clearTimeout(timer)
  timer = null
}

function fitField() {
  life.resize(field.columns, field.rows)
  render()
}

function setCellSize(size) {
  field.cellSize = size
  sizeInput.value = size
  get('size-value').textContent = size
  fitField()
}

playButton.addEventListener('click', () => (timer === null ? play() : pause()))

get('random').addEventListener('click', () => {
  patternSelect.selectedIndex = 0
  life.randomize(RANDOM_DENSITY)
  render()
})

sizeInput.addEventListener('input', () => setCellSize(Number(sizeInput.value)))

speedInput.addEventListener('input', () => {
  get('speed-value').textContent = speedInput.value
})

patternSelect.append(...PATTERNS.map(({ name }) => new Option(name)))
patternSelect.addEventListener('change', () => {
  const { rows } = PATTERNS.find(({ name }) => name === patternSelect.value)
  pause()
  setCellSize(Math.max(1, Math.min(field.cellSize, field.sizeFor(rows[0].length, rows.length))))
  life.place(rows)
  render()
})

get('fullscreen').hidden = !document.fullscreenEnabled // iPhones can't do it
get('fullscreen').addEventListener('click', () => {
  if (document.fullscreenElement) document.exitFullscreen()
  else stage.requestFullscreen()
})

life.randomize(RANDOM_DENSITY)
new ResizeObserver(fitField).observe(get('field')) // also draws the first frame
