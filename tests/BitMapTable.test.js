import { BitMapTable } from '../src/scripts/BitMapTable'



test('should create array', () => {
    const size = 3;

    const map = new BitMapTable(size, size)

    expect(map.length).toBe(size);
    expect(map[0].length).toBe(size);
  });