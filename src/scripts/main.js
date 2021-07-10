import { BitMapTable } from "./BitMapTable";

const square = new BitMapTable(3, 3);
square.init();

square.decrease(1, 1);

console.log(square.getTable);
