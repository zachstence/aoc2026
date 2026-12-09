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

---

Converting spiral index to row,col coordinate
Spiral starts at top left and goes right

e.g. 3x3 square

```txt
0 -> 0,0  start
1 -> 0,1  c++
2 -> 0,2  c++
3 -> 1,2  r++
4 -> 2,2  r++
5 -> 2,1  c--
6 -> 2,0  c--
7 -> 1,0  r--
8 -> 1,1  c++
```

e.g. 4x4 square

```txt
0 -> 0,0  start
1 -> 0,1  c++
2 -> 0,2  c++
3 -> 0,3  c++
4 -> 1,3  r++
5 -> 2,3  r++
6 -> 3,3  r++
7 -> 3,2  c--
8 -> 3,1  c--
9 -> 3,0  c--
10 -> 2,0 r--
11 -> 1,0 r--
12 -> 1,1 c++
13 -> 1,2 c++
14 -> 2,2 r++
15 -> 2,1 c--
```

but actually this problem only uses odd size squares so theres a center, not sure if that matters

regardless the pattern is

```txt
outer ring
c++ * (size-1)
r++ * (size-1)
c-- * (size-1)
r-- * (size-2)

next ring
go to corner
c++ * (size-3)
r++ * (size-3)
c-- * (size-3)
r-- * (size-4) - stop here with 4x4 because its *0 so no more moves we're done
```

but this algo requires us to walk the whole square to find a coord, can we do it just with math in O(1)?

e.g. 5x5
n=5

| i   | ring | coord | Math.ceil(Math.floor(Math.sqrt(nxn-i-1))/2) |
| --- | ---- | ----- | ------------------------------------------- |
| 0   | 2    | 0,0   | 2                                           |
| 1   | 2    | 0,1   | 2                                           |
| 2   | 2    | 0,2   | 2                                           |
| 3   | 2    | 0,3   | 2                                           |
| 4   | 2    | 0,4   | 2                                           |
| 5   | 2    | 1,4   | 2                                           |
| 6   | 2    | 2,4   | 2                                           |
| 7   | 2    | 3,4   | 2                                           |
| 8   | 2    | 4,4   | 2                                           |
| 9   | 2    | 4,3   | 2                                           |
| 10  | 2    | 4,2   | 2                                           |
| 11  | 2    | 4,1   | 2                                           |
| 12  | 2    | 4,0   | 2                                           |
| 13  | 2    | 3,0   | 2                                           |
| 14  | 2    | 2,0   | 2                                           |
| 15  | 2    | 1,0   | 2                                           |
| 16  | 1    | 1,1   | 1                                           |
| 17  | 1    | 1,2   | 1                                           |
| 18  | 1    | 1,3   | 1                                           |
| 19  | 1    | 2,3   | 1                                           |
| 20  | 1    | 3,3   | 1                                           |
| 21  | 1    | 3,2   | 1                                           |
| 22  | 1    | 3,1   | 1                                           |
| 23  | 1    | 2,1   | 1                                           |
| 24  | 0    | 2,2   | 0                                           |

```txt
16 in 0 ring = 4*4 = (5-1)*4 = (n-1)*4
8 in 1 ring = 2*4 = (3-1)*4 = (n-3)*4
1 in 2 ring => 0*4 = (1-1)*4 = (n-5)*4 => 1?

      ring  4    3    2    1    0
1*1 = 1  =                      1
3*3 = 9  =                 8 +  1
5*5 = 25 =           16 +  8 +  1
7*7 = 49 =      24 + 16 +  8 +  1
9*9 = 81 = 32 + 24 + 16 +  8 +  1
```

struggling to find a O(1) way to find ring from i. I think we could do it by looping over rings and comparing with number in each ring, thats not O(1) its O((n+1)/2) => O(n)

getting somewhere with floor(sqrt(nxn-i-1))... need to converge 3->4, 1->2

a -> b
4 -> 4
3 -> 4
2 -> 2
1 -> 2
0 -> 0

b = ceil(a/2)\*2
got it

```
ring = Math.ceil(Math.floor(Math.sqrt(n*n-i-1))/2)
```

now is that at all helpful to find the coord...?
