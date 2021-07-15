import { BitMap } from "./BitMap";
import { getRandomBit, debounce } from "./utils";

class GameOfLife {
  constructor(canvas, controls) {
    this.controls = controls;
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.cellSize = 10;
    this.deadColor = `#0a0e31`;
    this.aliveColor = `#209cff `;
    this.aliveCells = 0;
    this.cellsInRows = Math.floor(canvas.width / this.cellSize) - 1;
    this.cellsInColumn = Math.floor(canvas.height / this.cellSize) - 1;
    this.population = 0;
    this.generation = 0;
    this.isPlaying = false;

    this.init();
  }

  fillArrayWithRandom(t) {
    this.map.fillFromArr(
      this.map.toList().map((i) => {
        return { ...i, val: getRandomBit(t) };
      })
    );
  }

  repaint() {

    // this.ctx.clearRect(0, 0,  this.canvas.width,  this.canvas.height);
    this.map.toList().map((i) => {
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
    });

    this.controls.populationCount.innerHTML = this.population;
    this.controls.generationCount.innerHTML = this.generation;
  }

  reFill() {
    let count = 0;

    this.map.fillFromArr(
      this.map.toList().map((i) => {
        if (i.val === 1 && (i.neighbours === 2 || i.neighbours === 3)) {
          // keep alive
          count++;
          return { ...i, val: 1 };
        }

        if (i.val === 1 && i.neighbours < 2) {
          // underpopulation
          return { ...i, val: 0 };
        }

        if (i.val === 1 && i.neighbours > 3) {
          // overcrowding
          return { ...i, val: 0 };
        }

        if (i.val === 0 && i.neighbours === 3) {
          // reproduction
          count++;
          return { ...i, val: 1 };
        }

        return { ...i };
      })
    );

    this.population = count;
  }

  init() {
    this.map = new BitMap(this.cellsInRows, this.cellsInColumn);
    this.fillArrayWithRandom(0.85);
    this.repaint();

    let timer = null;

    const resizer = () => {
      const con = this.canvas.parentElement;
      (this.canvas.width =
        con.offsetWidth -
        parseFloat(getComputedStyle(document.documentElement).fontSize) * 2),
        (this.canvas.height =
          con.offsetHeight -
          -(
            parseFloat(getComputedStyle(document.documentElement).fontSize) * 2
          ));
      this.cellsInRows = Math.floor(this.canvas.width / this.cellSize) - 1;
      this.cellsInColumn = Math.floor(this.canvas.height / this.cellSize) - 1;
      this.map.resize(this.cellsInColumn, this.cellsInRows);
      this.isPlaying = true;
      tick();
    };

    const tick = () => {
      this.generation++;
      clearTimeout(timer);

      if (this.isPlaying) {
        this.reFill();
        this.repaint();
        timer = setTimeout(tick, 300);
      }
    };

    timer = setTimeout(tick, 300);

    const handleResize = debounce(() => {
      this.isPlaying = false;
      resizer();
    }, 1000);

    window.addEventListener("resize", handleResize);

    this.controls.playButton.addEventListener("click", () => {
      this.controls.playButton.style.display = "none";
      this.controls.pauseButton.style.display = "inline-block";
      this.isPlaying = true;
      tick();
    });

    this.controls.pauseButton.addEventListener("click", () => {
      this.controls.pauseButton.style.display = "none";
      this.controls.playButton.style.display = "inline-block";
      this.isPlaying = false;
    });

    this.controls.rangeSlider.addEventListener("change", (e) => {
      this.cellSize = parseInt(e.target.value);
      this.cellsInRows = Math.floor(this.canvas.width / this.cellSize) - 1;
      this.cellsInColumn = Math.floor(this.canvas.height / this.cellSize) - 1;
      resizer();
    });

    this.controls.randomButton.addEventListener("click", () => {
      this.fillArrayWithRandom(0.85);
      this.repaint();
    });

    this.controls.fullScreenButton.addEventListener("click", () => {
      if (!document.fullscreenElement) {
        this.controls.canvasWraper?.requestFullscreen();
        resizer();
      } else {
        document.exitFullscreen();
        resizer();
      }
    });
  }
}

window.GameOfLife = GameOfLife;
