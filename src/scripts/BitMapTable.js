import {library} from './lib'
const q = library[0].value;
export class BitMapTable {
  constructor(cellsInRows, cellsInColumn) {
    this.cellsInRow = cellsInRows;
    this.cellsInColumn = cellsInColumn;
    this.array = [[]];
  }

  get getTable() {
    return this.array;
  }

  makeRow(cells = this.cellsInRow) {
    return new Array(cells).fill(0);
  }

  makeTable(rows = this.cellsInColumn, cells = this.cellsInRow) {
    return new Array(rows).fill(0).map(() => this.makeRow(cells));
  }

  addRow(index = 0) {
    this.array.splice(index, 0, this.makeRow());
    this.cellsInColumn = this.array.length;
  }

  addColumn(index = 0) {
    this.array.forEach((row) => {
      row.splice(index, 0, 0);
    });
    this.cellsInRow = this.array[0].length;
  }

  removeRow(index = 0) {
    console.log(this.array[index])

    this.array.splice(index, 1);
  }

  removeColumn(index = 0) {
    this.array.forEach((row) => {
      row.splice(index, 1);
    });
    this.cellsInRow = this.array[0].length;
  }

  increase(rows = 0, columns = 0) {
    for (let i = rows; i > 0; i--) {
      this.addRow(i % 2 === 0 ? 0 : this.cellsInRow);
    }

    for (let j = columns; j > 0; j--) {
      this.addColumn(j % 2 === 0 ? 0 : this.cellsInColumn);
    }
  }

  decrease(rows = 0, columns = 0) {
   
    for (let i = rows; i > 0; i--) {
      
      this.removeRow(i % 2 === 0 ? 0 : this.cellsInColumn  - 1);
    }

    for (let j = columns; j > 0; j--) {
      this.removeColumn(j % 2 === 0 ? 0 : this.cellsInRow - 1);
    }
  }

  getCenterCoor(arr = [[]]) {
    return {
      row: Math.ceil(arr.length / 2),
      cell: Math.ceil(arr[0].length / 2),
    };
  }

  getSize(arr) {
    return { rows: arr.length, cells: arr[0].length };
  }

  walk (arr, func) {
    let temp = this.makeTable(arr.length, arr[0].length)

    for (let i = arr[0].length - 1; i >= 0 ; i--) {
      for (let j = arr.length - 1; j >= 0; j--) {
        temp[i][j] = func(arr[i][j], i, j)
      }
    }

    return temp;
  }

  resize (newRows, newCells) {
    const oldSize = this.getSize(this.array);

    if (oldSize.rows < newRows) {
      this.increase(newRows - oldSize.rows, 0)
    } else {
      this.decrease(oldSize.rows - newRows, 0)
    }

    if (oldSize.cells < newCells) {
      this.increase(0, newCells - oldSize.cells)
    } else {
      this.decrease(0, oldSize.cells - newCells)
    }
  }

  insert(subArr) {
    const arrCenter = this.getCenterCoor(this.array);
    const subArrCenter = this.getCenterCoor(subArr);

    const offset = {
      row: arrCenter.row - subArrCenter.row,
      cell: arrCenter.cell - subArrCenter.cell
    }


    this.walk(subArr, (i, row, cell) => {
      this.array[row + offset.row][cell + offset.cell] = i;
     });
  }

  init() {
    this.array = this.makeTable();
  }
}

const b = new BitMapTable(5, 5);

b.init();


b.resize(3,3)
console.log(b.getTable);