import {BitMap} from './BitMap'
import {getRandomBit} from './utils'


class GameOfLife {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.cellSize = 10;
    this.deadColor = `#0a0e31`;
    this.aliveColor = `#209cff `;
    // const fontSize = parseFloat(getComputedStyle(document.documentElement).fontSize)
    // console.log(fontSize)
    this.cellsInRows = Math.floor((canvas.width) / this.cellSize) - 1;
    this.cellsInColumn = Math.floor((canvas.height) / this.cellSize) - 1;

    this.init()
  }

  fillArrayWithRandom() {
    this.map.fillFromArr(this.map.toList().map((i)=> {
      return ({...i, val: getRandomBit()})
    }))
  }

  repaint(){

    this.map.toList().map((i)=> {
      const color = i.val === 1 ? this.aliveColor : this.deadColor;
      this.ctx.fillStyle = color;
      this.ctx.beginPath();
      this.ctx.arc(
        i.row * this.cellSize + (this.cellSize + 1),
        i.cell * this.cellSize + (this.cellSize + 1),
        this.cellSize / 2 - 1,
        0,
        2 * Math.PI
      );
      this.ctx.closePath();
      this.ctx.fill();
    })
  }

  reFill() {
    this.map.fillFromArr(this.map.toList().map((i) => {
    if (i.val === 1 && (i.neighbours === 2 || i.neighbours === 3)) {
      // keep alive
      return {...i, val: 1};
    }

    if (i.val === 1 && i.neighbours < 2) {
      // underpopulation
      return {...i, val: 0};
    }

    if (i.val === 1 && i.neighbours > 3) {
      // overcrowding
      return {...i, val: 0};
    }

    if (i.val === 0 && i.neighbours === 3) {
      // reproduction
      return {...i, val: 1};
    }

    return {...i};
    }))
  }

  init () {
    this.map = new BitMap(this.cellsInRows, this.cellsInColumn);
    this.fillArrayWithRandom();
    this.repaint()
    let isPlay = true;
let timer = null;

    const resizer = ( ) => {
      const con = this.canvas.parentElement;
      this.canvas.width = con.offsetWidth - (parseFloat(getComputedStyle(document.documentElement).fontSize) * 2),
      this.canvas.height = con.offsetHeight -  - (parseFloat(getComputedStyle(document.documentElement).fontSize) * 2);
      this.cellsInRows = Math.floor(( this.canvas.width) / this.cellSize) - 1;
      this.cellsInColumn = Math.floor(( this.canvas.height) / this.cellSize) - 1;
      this.map.resize(this.cellsInColumn,this.cellsInRows);
      isPlay = true;
      tick()
    }

    const tick = () => {
      clearTimeout(timer);
      console.log('tick')
      if (isPlay) {
        this.reFill()
        this.repaint()
        timer = setTimeout(tick, 300)
      }
    }

    timer = setTimeout(tick, 300)

    window.addEventListener('resize', () => {
      isPlay = false;
      resizer()
    })
  }
}

window.GameOfLife = GameOfLife;
