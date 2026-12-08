import run from "aocrunner";

type ParsedInput = {
  lightIds: Set<number>;
  connections: Map<number, number[]>;
};

const appendToMapArrayValue = <K, V>(
  map: Map<K, V[]>,
  key: K,
  valueToAppend: V,
): void => {
  if (map.has(key)) map.get(key)!.push(valueToAppend);
  else map.set(key, [valueToAppend]);
};

const parseInput = (rawInput: string): ParsedInput => {
  const lightIds = new Set<number>();
  const connections = new Map<number, number[]>();

  const lines = rawInput.split("\n");
  for (const line of lines) {
    const [lightIdStr, connectionsStr] = line.split("-");

    const lightId = parseInt(lightIdStr);
    lightIds.add(lightId);

    const connectedLightIds = connectionsStr.split(",").map((s) => parseInt(s));
    connectedLightIds.forEach((connectedLightId) => {
      lightIds.add(connectedLightId);
      appendToMapArrayValue(connections, lightId, connectedLightId);
      appendToMapArrayValue(connections, connectedLightId, lightId);
    });
  }

  return { lightIds, connections };
};

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const numLights = input.lightIds.size;
  const squareSize = Math.sqrt(numLights);

  let excludedLightIds = new Set<number>();

  // When this loop is done all should be excluded except for the center
  // May be a better way to structure this
  for (let i = squareSize; i > 1; i -= 2) {
    const toExclude = new Set<number>();
    input.lightIds.forEach((lightId) => {
      const numNonExcludedConnections = input.connections
        .get(lightId)!
        .filter(
          (connectedLightId) => !excludedLightIds.has(connectedLightId),
        ).length;
      if (numNonExcludedConnections !== 4) {
        // Corner or edge, exclude it for the next pass
        toExclude.add(lightId);
      }
    });
    excludedLightIds = excludedLightIds.union(toExclude);
  }

  const left = input.lightIds.difference(excludedLightIds);

  if (left.size !== 1) {
    throw new Error(`Found multiple values left for middle of grid ${left}`);
  }

  const solution = left.values().next().value!;

  return solution.toString();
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
7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3
`,
        expected: "6",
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
