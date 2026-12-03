import run from "aocrunner";

type Char = "#" | ".";
type Map = Char[][];
type Coord = { r: number; c: number };

const parseInput = (rawInput: string): Map =>
  rawInput.split("\n").map((line) => line.split("") as Char[]);

const getSquareCoords = (
  tl: Coord,
  size: number,
): { tl: Coord; tr: Coord; bl: Coord; br: Coord } => {
  const { r, c } = tl;
  const tr = { r, c: c + size };
  const bl = { r: r + size, c };
  const br = { r: r + size, c: c + size };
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

        // console.log("Found square", { r1, c1, r2, c2 });
        count++;
      }
    }
  }

  return count.toString();
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  return;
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
      // {
      //   input: ``,
      //   expected: "",
      // },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
