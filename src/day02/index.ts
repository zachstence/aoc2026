import run from "aocrunner";
import { mod } from "../utils/index.js";

const WAYPOINTS = "roygbv";

const COLOR_INDICES = new Map([
  ["r", 0],
  ["o", 1],
  ["y", 2],
  ["g", 3],
  ["b", 4],
  ["v", 5],
]);

const NUM_COLORS = 6;

const part1 = (input: string) => {
  let index = 0;
  let totalDistance = 0;
  for (const color of input) {
    let nextIndex = COLOR_INDICES.get(color)!;
    let distance;
    if (nextIndex > index) distance = nextIndex - index;
    else distance = nextIndex + NUM_COLORS - index;
    totalDistance += distance;
    index = nextIndex;
  }

  return totalDistance.toString();
};

const part2 = (input: string) => {
  const counts = new Map<string, number>();
  input
    .split("")
    .forEach((char) => counts.set(char, (counts.get(char) ?? 0) + 1));

  let rearranged = "";
  while (rearranged.length < input.length) {
    const currentColor = rearranged[rearranged.length - 1] ?? "r";
    const currentIndex = COLOR_INDICES.get(currentColor)!;

    for (let i = 0; i < NUM_COLORS; i++) {
      const potentialNextColor = WAYPOINTS[mod(currentIndex - i, NUM_COLORS)];
      const count = counts.get(potentialNextColor) ?? 0;
      if (count > 0) {
        rearranged += potentialNextColor;
        counts.set(potentialNextColor, count - 1);
        break;
      }
    }
  }

  const totalDistance = part1(rearranged);

  return totalDistance.toString();
};

run({
  part1: {
    tests: [
      {
        input: `obbvb`,
        expected: "16",
      },
      {
        input: `roygbv`,
        expected: "11",
      },
      {
        input: `vbgyor`,
        expected: "30",
      },
      {
        input: `vvvvvv`,
        expected: "35",
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `rybryb`,
        expected: "32",
      },
      {
        input: `vrvbvg`,
        expected: "33",
      },
      {
        input: `groovyyoyo`,
        expected: "55",
      },
      {
        input: `roygbvroygbvroygbv`,
        expected: "103",
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
