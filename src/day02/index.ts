import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput;

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const colorIndices: Record<string, number> = {
    r: 0,
    o: 1,
    y: 2,
    g: 3,
    b: 4,
    v: 5,
  };
  let index = 0;
  let totalDistance = 0;
  for (const color of input) {
    let nextIndex = colorIndices[color]!;
    let distance;
    if (nextIndex > index) distance = nextIndex - index;
    else distance = nextIndex + 6 - index;
    totalDistance += distance;
    index = nextIndex;
  }

  return totalDistance.toString();
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  return;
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
