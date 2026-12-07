import run from "aocrunner";
import assert from "node:assert";

type Char = string;

const parseInput = (rawInput: string): string => rawInput;

const isValidInstructions = (
  instructions: string,
  barcode: string,
): boolean => {
  for (let i = 0; i < barcode.length; i++) {
    const expected = barcode[i]!;
    if (expected === "?") continue;
    const instruction = instructions[i % instructions.length];
    if (instruction !== expected) return false;
  }
  return true;
};

const solve = (damagedBarcodes: Char[][]) => {
  let total = 0;
  for (const damagedBarcode of damagedBarcodes) {
    // console.log("=".repeat(50));
    // console.log("barcode", damagedBarcode.join(""));

    const indicesToCheck = damagedBarcode
      .map((c, i) => (c === "?" ? undefined : i))
      .filter((x): x is NonNullable<typeof x> => x !== undefined);
    const maxPossibleLength = (indicesToCheck.at(-1) ?? -1) + 1;
    // console.log({ indicesToCheck, maxPossibleLength });

    let length = 1;
    for (; length <= maxPossibleLength; length++) {
      // console.group("LENGTH", length);
      const map = new Map<number, Char>();
      let found = false;
      for (const i of indicesToCheck) {
        const color = damagedBarcode[i];
        const capped = i % length;
        // console.log({ i, capped, color });
        const existing = map.get(capped);
        if (existing && existing !== color) {
          // console.log("no work");
          found = false;
          break;
        }
        map.set(capped, color);
        found = true;
      }
      // console.groupEnd();

      if (found) {
        // const instructions = Array.from({ length }).map(
        //   (_, i) => map.get(i) ?? ".",
        // );
        // const isValid = isValidInstructions(
        //   instructions.join(""),
        //   damagedBarcode.join(""),
        // );
        // if (!isValid) {
        //   console.log({
        //     damagedBarcode,
        //     instructions,
        //     isValid,
        //   });
        // }
        break;
      } else {
        // console.error("DIDNT FIND A SOLUTION");
      }
    }

    total += length;
  }

  return total.toString();
};

const part1 = (rawInput: string) => {
  const damagedBarcodes = rawInput.split("\n").map((line) => line.split(""));
  return solve(damagedBarcodes);
};

const part2 = (rawInput: string) => {
  const damagedBarcode = rawInput.replaceAll("\n", "").split("");
  return solve([damagedBarcode]);
};

assert(isValidInstructions("rgb", "rgbrgbrgbr"));
assert(isValidInstructions("vr", "?rv"));
assert(isValidInstructions("ovyvo", "o??v???y"));
assert(isValidInstructions("bvbg", "??bg?v??"));
assert(isValidInstructions("b", "??b?????"));
assert(isValidInstructions("r", "???"));

run({
  part1: {
    tests: [
      { input: "rgbrgbrgbr", expected: "3" },
      { input: "?rv", expected: "2" },
      { input: "o??v???y", expected: "5" },
      { input: "??bg?v??", expected: "4" },
      { input: "??b?????", expected: "1" },
      { input: "???", expected: "1" },
      {
        input: `
rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???
`,
        expected: "16",
      },
      {
        input: `bbo`,
        expected: "3",
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `
rro??
?g
?g???
??r?????
??g?
??
yy?v?o
???v
b?g??
?y??v?or
????r?o
??
?????
?r??v?r
`,
        expected: "16",
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
