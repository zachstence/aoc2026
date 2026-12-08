import run from "aocrunner";
import { Button, parseButton } from "./buttons.js";
import { Permutation } from "js-combinatorics";

const MAX_ITERS = 1_000;

const parseInput = (rawInput: string): Button[] => {
  const buttonStrs = rawInput.split(" ");
  const buttons = buttonStrs.map((buttonStr) => parseButton(buttonStr));
  return buttons;
};

function* concatIterables<T>(
  ...iterables: Iterable<T>[]
): Generator<T, void, undefined> {
  for (const iterable of iterables) {
    yield* iterable;
  }
}

const part1 = (rawInput: string) => {
  const buttons = parseInput(rawInput);

  const indices = Array.from({ length: buttons.length }).flatMap((_, i) => [
    i,
    i,
    i,
  ]);

  const iter = concatIterables(
    [],
    new Permutation(indices, 1),
    new Permutation(indices, 2),
    new Permutation(indices, 3),
  );

  let sum = 0;
  const map = new Map<number, number[]>();
  const processed = new Set<string>();
  let i = 0;
  for (const perm of iter) {
    if (i > MAX_ITERS) throw new Error("MAX_ITERS reached");
    if (processed.has(perm.join(""))) continue;

    let current = 0;
    for (const index of perm) {
      current = buttons[index].exec(current);
    }

    if (map.has(current)) continue;
    map.set(current, perm);
    processed.add(perm.join(""));

    sum += current;
    i++;
  }

  // Array.from(map.entries())
  //   .sort(([a], [b]) => a - b)
  //   .forEach(([result, perm]) =>
  //     console.log(`${result}: ${perm.map((i) => buttons[i].str).join("")}`),
  //   );

  return sum.toString();
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  return;
};

run({
  part1: {
    tests: [
      {
        input: `[9] [*9] [/2] [1->9] [oct] [bksp]`,
        expected: "4268",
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
