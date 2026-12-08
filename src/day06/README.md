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

...

