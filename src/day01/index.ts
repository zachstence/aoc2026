import run from "aocrunner";

const parseInput = (rawInput: string): number[] =>
  rawInput
    .trim()
    .split("\n")
    .map((s) => parseInt(s));

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const counts = new Map<number, number>();
  for (const num of input) {
    const current = counts.get(num) ?? 0;
    counts.set(num, current + 1);
  }

  const [a, b, c] = Array.from(counts.entries())
    .sort(([_, aCount], [__, bCount]) => (aCount > bCount ? -1 : 1))
    .map(([num]) => num);

  return (a * b * c).toString();
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const counts = new Map<number, number>();
  for (const num of input) {
    const current = counts.get(num) ?? 0;
    counts.set(num, current + 1);
  }

  const [a, b, c] = Array.from(counts.entries())
    .sort(([_, aCount], [__, bCount]) => (aCount < bCount ? -1 : 1))
    .map(([num]) => num);

  return (a * b * c).toString();
};

run({
  part1: {
    tests: [
      {
        input: `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76
`,
        expected: "186276",
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76
`,
        expected: "193050",
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
