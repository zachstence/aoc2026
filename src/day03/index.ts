import run from "aocrunner";

type Char = "#" | ".";
type Map = Char[][];
type Coord = { r: number; c: number };

const parseInput = (rawInput: string): Map =>
  rawInput.split("\n").map((line) => line.split("") as Char[]);

const getSquareCoords = (
  anchor: Coord,
  size: number,
  rotation = 0,
): { tl: Coord; tr: Coord; bl: Coord; br: Coord } => {
  const { r, c } = anchor;
  const tl = { r: r, c: c + rotation };
  const tr = { r: r + rotation, c: c + size };
  const bl = { r: r + size - rotation, c };
  const br = { r: r + size, c: c + size - rotation };

  return { tl, tr, bl, br };
};

const part1 = (rawInput: string) => {
  const map = parseInput(rawInput);
  const mapSize = map.length;

  let count = 0;
  for (let r = 0; r < map.length; r++) {
    for (let c = 0; c < map[r].length; c++) {
      const charTL = map[r][c]!;
      if (charTL !== "#") continue;

      for (let size = 1; size < mapSize - r; size++) {
        const { tr, bl, br } = getSquareCoords({ r, c }, size);
        const charTR = map[tr.r][tr.c]!;
        const charBL = map[bl.r][bl.c]!;
        const charBR = map[br.r][br.c]!;
        if (charTR !== "#" || charBL !== "#" || charBR !== "#") continue;

        count++;
      }
    }
  }

  return count.toString();
};

const part2 = (rawInput: string) => {
  const map = parseInput(rawInput);
  const mapSize = map.length;

  let count = 0;
  for (let r = 0; r < map.length; r++) {
    for (let c = 0; c < map[r].length; c++) {
      for (let size = 1; size < mapSize - r; size++) {
        for (let rotation = 0; rotation < size; rotation++) {
          const { tl, tr, bl, br } = getSquareCoords({ r, c }, size, rotation);
          const charTL = map[tl.r][tl.c]!;
          const charTR = map[tr.r][tr.c]!;
          const charBL = map[bl.r][bl.c]!;
          const charBR = map[br.r][br.c]!;
          if (
            charTL !== "#" ||
            charTR !== "#" ||
            charBL !== "#" ||
            charBR !== "#"
          )
            continue;

          count++;
        }
      }
    }
  }

  return count.toString();
};

run({
  part1: {
    tests: [
      {
        input: `
#...#
.....
.....
.....
#...#
`,
        expected: "1",
      },
      {
        input: `
.#..#
.....
.....
.#..#
.....
`,
        expected: "1",
      },
      {
        input: `
.....
.....
.##..
.##..
.....
`,
        expected: "1",
      },
      {
        input: `
#.###
.##.#
##.##
.#.#.
.##.#
`,
        expected: "1",
      },
      {
        input: `
#..#
.##.
.##.
#..#
`,
        expected: "2",
      },
      {
        input: `
#...#
.....
..#.#
.....
#.#.#
`,
        expected: "2",
      },
      {
        input: `
#...#..
.......
..#...#
.......
#...#..
.......
..#...#
`,
        expected: "2",
      },
      {
        input: `
.##..
.##.#
.....
#.##.
..##.
`,
        expected: "2",
      },
      {
        input: `
#.#.#
.....
#.#.#
.....
#.#.#
`,
        expected: "5",
      },
      {
        input: `
#####
#####
#####
#####
#####
`,
        expected: "30",
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `
#...#
.....
.....
.....
#...#
`,
        expected: "1",
      },
      {
        input: `
.#...
....#
.....
#....
...#.
`,
        expected: "1",
      },
      {
        input: `
..#..
.....
#...#
.....
..#..
`,
        expected: "1",
      },
      {
        input: `
....#..
.......
#......
.......
......#
.......
..#....
`,
        expected: "1",
      },
      {
        input: `
#..#..#
.......
.......
#..#..#
.......
.......
#..#..#
`,
        expected: "6",
      },
      {
        input: `
..#....
....#..
.#....#
...#...
#....#.
..#....
....#..
`,
        expected: "6",
      },
      {
        input: `
#.###
.##.#
##.##
.#.#.
.##.#
`,
        expected: "5",
      },
      {
        input: `
#######
#######
#######
#######
#######
#######
#######
`,
        expected: "196",
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
