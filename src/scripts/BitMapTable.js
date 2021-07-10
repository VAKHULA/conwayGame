export class BitMapTable {
    constructor(cellsInRows, cellsInColumn) {
       this.cellsInRow = cellsInRows;
       this.cellsInColumn = cellsInColumn;
       this.array = [[]];
    }

    get getTable() {
       return this.array;
    }

    makeRow() {
       return new Array(this.cellsInRow).fill(0);
    }

    makeTable() {
       return new Array(this.cellsInColumn).fill(0).map(() => (this.makeRow()));
    }

    addRow(index = 0) {
       this.array.splice(index, 0, this.makeRow());
       this.cellsInColumn = this.array.length;
    }

    addColumn(index = 0){
       this.array.forEach((row) => { row.splice(index, 0, 0); });
       this.cellsInRow = this.array[0].length;
    }

    removeRow(index = 0){
       this.array.splice(index, 1);
       this.cellsInColumn = this.array.length;
    }

    removeColumn(index = 0){
       this.array.forEach((row) => { row.splice(index, 1); });
       this.cellsInRow = this.array[0].length;
    }

    increase(rows = 0, columns = 0) {
       for(let i = rows; i > 0; i--) {
          this.addRow((i % 2) === 0 ? 0 : this.cellsInRow)
       }

       for(let j = columns; j > 0; j--) {
          this.addColumn((j % 2) === 0 ? 0 : this.cellsInColumn)
       }
    }

    decrease(rows = 0, columns = 0) {
       for(let i = rows; i > 0; i--) {
          this.removeRow((i % 2) === 0 ? 0 : this.cellsInRow - 1)
       }

       for(let j = columns; j > 0; j--) {
          this.removeColumn((j % 2) === 0 ? 0 : this.cellsInColumn - 1)
       }
    }

    get getSize () {
       return {rows: this.cellsInRow, cells: this.cellsInColumn}
    }

    init() {
       this.array = this.makeTable()
    }
 }
