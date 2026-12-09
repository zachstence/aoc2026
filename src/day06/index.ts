import run from "aocrunner";

const MAX_ITERS = 1000;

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

const displayGrid = (grid: unknown[][], itemWidth: number): void => {
  for (let r = 0; r < grid.length; r++) {
    let line = "";
    for (let c = 0; c < grid[r].length; c++) {
      const item = grid[r][c];
      const paddedId = `${item}`
        .substring(0, itemWidth)
        .padStart(itemWidth, "0");
      if (c === 0) {
        line += paddedId;
      } else {
        line += `--${paddedId}`;
      }
    }
    if (r !== 0) {
      const verticalConnectionsLine = ("|".padStart(itemWidth) + "  ").repeat(
        grid[r].length,
      );
      console.log(verticalConnectionsLine);
    }
    console.log(line);
  }
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);
  const squareSize = Math.sqrt(input.lightIds.size);
  const outerPerimeter = squareSize * 2 + (squareSize - 2) * 2;

  // Test coordinates
  // const id1Coord = [11, 20]
  // const id2Coord = [10, 22]
  // const id3Coord = [12, 20]

  // Real coordinates
  // const id1Coord = [47, 30]
  // const id2Coord = [29, 59]
  // const id3Coord = [56, 35]

  const grid = Array.from({ length: squareSize }).map(() =>
    Array.from({ length: squareSize }),
  );

  // Start at a corner
  let current = input.lightIds
    .values()
    .find((lightId) => input.connections.get(lightId)!.length === 2)!;
  const visited = new Set([current]);

  for (let i = 0; i < input.lightIds.size - 1; i++) {
    console.group({ i, current });
    const connectedToCurrentNotVisited = input.connections
      .get(current)!
      .map((id) => ({
        id,
        visited: visited.has(id),
        connections: input.connections.get(id)!.length,
        nonVisitedConnections: input.connections
          .get(id)!
          .filter((id2) => !visited.has(id2)).length,
      }))
      .filter((o) => !o.visited);
    console.log({ connectedToCurrent: connectedToCurrentNotVisited });

    const next = connectedToCurrentNotVisited.sort((a, b) => {
      if (a.connections < b.connections) return -1;
      if (a.nonVisitedConnections < b.nonVisitedConnections) return -1;
      return 1;
    })[0]!.id;
    current = next;
    visited.add(current);

    // Set item in grid
    const r = 0;
    const c = 0;
    grid[r][c] = current;

    console.groupEnd();
  }

  console.log({ visited });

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
        expected: "12,22",
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: true,
});
