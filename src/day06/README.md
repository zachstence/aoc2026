# 🎄 Advent of Code 2026 - day 6 🎄

## Info

Task description: [link](https://adventofcode.com/2026/day/6)

## Notes

### Part 1

- We know the size of the square as the sqrt of the number of IDs
- The value in the center is the one equidistant from every corner
- If we can work out the spatiality, then its easy to get to the center
  - We know the corners are lights with exactly 2 connections
  - We know the edges are lights with exactly 3 connections
  - Knowing corners and edges, count connections of the interior lights _excluding_ corners and edges, basically making the next smallest square
  - Continue until your square has no corners or edges, that's the center

### Part 2

- First, find current coords of lights 1, 2, and 3
  - We already have a way of finding which "ring" the light is in from Part 1
- Then, determine correct transformation(s) to line them up with expected coords, transform whole grid
- Then, find coord of light 2026

Actually maybe we can't know exact coords of 1, 2, and 3... all we can know is their distances from each other. That's the whole problem, we don't know the orientation of the grid, just what is connected to what.

Using the rings, here's what we can know about the distance between two lights

1. How many rings apart they are
2. How far apart they are _on the same ring_ (if they're on the same ring)

Kinda like polar coordinates?
But odds are they aren't on the same ring...
But we can know the distance from the corners of its own ring

Concrete example to help illustrate
I think we just need to pick a corner to be the top left and then we've got our "initial" orientation

```txt
...........
...........
..1........
...........
...........
.....c.....
..........3
...........
...........
...2.......
...........
```

R is index of the ring from the center at 0
Theta is an index from the top left corner going clockwise
Row,Col is 0-indexed cartesian coordinate

| ID  | R   | Theta | Row | Col |
| --- | --- | ----- | --- | --- |
| 1   | 3   | 0     | 2   | 2   |
| 2   | 4   | 22    | 9   | 3   |
| 3   | 5   | 16    | 6   | 10  |

Transformations: Defining two adjacent corners (e.g. top left and top right) is enough to fully define the square
So I think we just pick which two corners of the outermost ring are top left and top right, and then the rest of the square can be computed from that

OOOOOH or maybe we do a spiral starting with one of the outer corners and working our way inwards to build the grid out?
