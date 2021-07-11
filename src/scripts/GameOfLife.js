import { BitMap } from "./BitMap";

class GameOfLife {
  constructor(canvas) {
    this.ctx = canvas.getContext("2d");
    this.cellSize = 10;
    this.deadColor = `#181818`;
    this.aliveColor = `#FF756B`;
    this.cellsInColumn = Math.floor(canvas.width / this.cellSize) - 1;
    this.cellsInRows = Math.floor(canvas.height / this.cellSize) - 1;
    this.activeArray = [];
    this.inactiveArray = [];
    this.generationCount = 0;
    this.aliveCellsCount = 0;
    this.isRunning = false;
    this.timer = null;
    this.iconPlay = "";
    this.iconPause = "";
    this.speed = 2; // times per sec
    this.debug = false;

    this.map = new BitMap(this.cellsInRows, this.cellsInColumn);
    console.log(this.map);
  }

  getEmptyArray() {
    let arr = [];
    for (let i = 0; i < this.cellsInRows; i++) {
      arr[i] = [];
      for (let j = 0; j < this.cellsInColumn; j++) {
        arr[i][j] = 0;
      }
    }

    return arr;
  }

  setInitialArray() {
    this.activeArray = this.getEmptyArray();
    this.inactiveArray = this.activeArray;
  }

  resize(canvas) {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    this.cellsInColumn = Math.floor(canvas.width / this.cellSize) - 1;
    this.cellsInRows = Math.floor(canvas.height / this.cellSize) - 1;

    this.setInitialArray();
    this.fillArrayWithRandom();
    this.repaint();
  }

  fillArrayWithRandom() {
    let count = 0;

    if (this.debug) {
      this.activeArray[7][16] = 1;
      this.activeArray[7][17] = 1;
      this.activeArray[7][18] = 1;

      this.activeArray[5][6] = 1;
      this.activeArray[6][7] = 1;
      this.activeArray[7][5] = 1;
      this.activeArray[7][6] = 1;
      this.activeArray[7][7] = 1;

      this.activeArray[1][1] = 1;
      this.activeArray[1][2] = 1;
      this.activeArray[2][1] = 1;
      this.activeArray[2][2] = 1;

      count = 12;
    } else {
      for (let i = 0; i < this.cellsInRows; i++) {
        for (let j = 0; j < this.cellsInColumn; j++) {
          const val = Math.random() > 0.5;
          this.activeArray[i][j] = val ? 1 : 0;
          count = val ? count + 1 : count;
        }
      }
    }

    this.aliveCellsCount = count;
    this.generationCount = 0;
  }

  repaint() {
    for (let i = 0; i < this.cellsInRows; i++) {
      for (let j = 0; j < this.cellsInColumn; j++) {
        const color =
          this.activeArray[i][j] == 1 ? this.aliveColor : this.deadColor;

        this.ctx.fillStyle = color;
        this.ctx.beginPath();
        this.ctx.arc(
          j * this.cellSize + (this.cellSize + 1),
          i * this.cellSize + (this.cellSize + 1),
          this.cellSize / 2 - 1,
          0,
          2 * Math.PI
        );
        this.ctx.closePath();
        this.ctx.fill();
      }
    }

    this.updateCounts();
  }

  setCellValueHelper(row, col) {
    let val = 0;

    try {
      val = this.activeArray[row][col];
    } catch (e) {
      val = 0;
    }

    return val || 0;
  }

  getCountOfNeighbours(row, col) {
    let total_neighbours = 0;
    total_neighbours += this.setCellValueHelper(row - 1, col - 1);
    total_neighbours += this.setCellValueHelper(row - 1, col);
    total_neighbours += this.setCellValueHelper(row - 1, col + 1);
    total_neighbours += this.setCellValueHelper(row, col - 1);
    total_neighbours += this.setCellValueHelper(row, col + 1);
    total_neighbours += this.setCellValueHelper(row + 1, col - 1);
    total_neighbours += this.setCellValueHelper(row + 1, col);
    total_neighbours += this.setCellValueHelper(row + 1, col + 1);

    return total_neighbours;
  }

  getNextCellValue(row, col) {
    const total = this.getCountOfNeighbours(row, col);

    if (this.activeArray[row][col] === 1 && (total === 2 || total === 3)) {
      // keep alive
      return 1;
    }

    if (this.activeArray[row][col] === 1 && total < 2) {
      // underpopulation
      return 0;
    }

    if (this.activeArray[row][col] === 1 && total > 3) {
      // overcrowding
      return 0;
    }

    if (this.activeArray[row][col] === 0 && total === 3) {
      // reproduction
      return 1;
    }

    return 0;
  }

  updateLifeCycle() {
    this.inactiveArray = this.getEmptyArray();
    let count = 0;

    for (let i = 0; i < this.cellsInRows; i++) {
      for (let j = 0; j < this.cellsInColumn; j++) {
        let new_state = this.getNextCellValue(i, j);
        count = new_state ? count + 1 : count;
        this.inactiveArray[i][j] = new_state;
      }
    }

    this.activeArray = this.inactiveArray;
    this.generationCount = this.generationCount + 1;
    this.aliveCellsCount = count;
  }

  play(e) {
    if (this.isRunning) {
      e.target.innerHTML = this.iconPlay;
      clearInterval(this.timer);
      this.isRunning = false;
      this.updateCounts();
    } else {
      this.timer = setInterval(() => {
        e.target.innerHTML = this.iconPause;
        this.updateLifeCycle();
        this.repaint();
      }, 1000 / this.speed);

      this.isRunning = true;
    }
  }

  randomize() {
    this.fillArrayWithRandom();
    this.repaint();
  }

  init(updateCounts, iconPlay, iconPause) {
    this.iconPlay = iconPlay;
    this.iconPause = iconPause;
    this.updateCounts = updateCounts;
    this.setInitialArray();
    this.fillArrayWithRandom();
    this.repaint();
  }
}

window.GameOfLife = GameOfLife;
