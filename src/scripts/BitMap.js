export class BitMap {
  constructor(cellsInRows, cellsInColumn) {
    this.cellsInRow = cellsInRows;
    this.cellsInColumn = cellsInColumn;

    this.array = this.makeTable(cellsInColumn, cellsInRows);
  }

  get getTable() {
    return this.array;
  }

  makeRow(cells) {
    return new Array(cells).fill(0);
  }

  makeTable(rows, cells) {
    return new Array(rows).fill(0).map(() => this.makeRow(cells));
  }

  addRow(index = 0) {
    this.array.splice(index, 0, this.makeRow(this.cellsInRow));
    this.cellsInColumn = this.array.length;
  }

  addColumn(index = 0) {
    this.array.forEach((row) => {
      row.splice(index, 0, 0);
    });
    this.cellsInRow = this.array[0].length;
  }

  removeRow(index = 0) {
    this.array.splice(index, 1);
    this.cellsInColumn = this.array.length;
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
      this.removeRow(i % 2 === 0 ? 0 : this.cellsInColumn - 1);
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

  walk(arr, func) {
    let temp = this.makeTable(arr.length, arr[0].length);

    for (let i = arr[0].length - 1; i >= 0; i--) {
      for (let j = arr.length - 1; j >= 0; j--) {
        temp[j][i] = func(arr[j][i], i, j);
      }
    }

    return temp;
  }

  resize(newRows, newCells) {
    const oldSize = this.getSize(this.array);

    if (oldSize.rows < newRows) {
      this.increase(newRows - oldSize.rows, 0);
    } else {
      this.decrease(oldSize.rows - newRows, 0);
    }

    if (oldSize.cells < newCells) {
      this.increase(0, newCells - oldSize.cells);
    } else {
      this.decrease(0, oldSize.cells - newCells);
    }
  }

  insert(subArr) {
    const arrCenter = this.getCenterCoor(this.array);
    const subArrCenter = this.getCenterCoor(subArr);

    const offset = {
      row: arrCenter.row - subArrCenter.row,
      cell: arrCenter.cell - subArrCenter.cell,
    };

    this.walk(subArr, (i, row, cell) => {
      this.array[row + offset.row][cell + offset.cell] = i;
    });
  }

  getCellValue(row, col) {
    let val = 0;

    try {
      val = this.array[col][row];
    } catch (e) {
      val = 0;
    }

    return val || 0;
  }

  setCellValue(row, col, val) {
    this.array[col][row] = val;
  }

  getCountOfNeighbours(row, col) {
    return (
      0 +
      this.getCellValue(row - 1, col - 1) +
      this.getCellValue(row - 1, col) +
      this.getCellValue(row - 1, col + 1) +
      this.getCellValue(row, col - 1) +
      this.getCellValue(row, col + 1) +
      this.getCellValue(row + 1, col - 1) +
      this.getCellValue(row + 1, col) +
      this.getCellValue(row + 1, col + 1)
    );
  }

  fill(subArr) {
    this.walk(subArr, (i, row, cell) => {
      this.array[row][cell] = i;
    });
  }

  toList() {
    let list = [];
    this.walk(this.array, (i, row, cell) => {
      list.push({
        row: row,
        cell: cell,
        val: this.array[cell][row],
        neighbours: this.getCountOfNeighbours(row, cell),
      });
    });

    return list;
  }

  fillFromArr(subArr) {
    subArr.map((i) => {
      this.array[i.cell][i.row] = i.val;
    });
  }
}
