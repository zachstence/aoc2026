# 🎄 Advent of Code 2026 - day 4 🎄

## Info

Task description: [link](https://adventofcode.com/2026/day/4)

## Notes

Step 1: Trim question marks at start and end of barcode

- end has no impact on instructions
- start only has impact on the "rotation" of the instructions, not the order

---

barcode: o??v???y
length: 8
indices:
o - 0
v - 3
y - 7

distances:
o <-> v = 3
o <-> y = 7
v <-> y = 4

instruction: o.yv. (. means it can be any char, insignificant)
length: 5
indices:
o - 0
v - 3
y - 2

distances:
o <-> v = 3
o <-> y = 2
v <-> y = 1

index translation?
0 -> 0
3 -> 3
7 -> 2

---

### Instruction Length = 1, 2

Don't work because we have 3 unique chars in barcode

### Instruction Length = 3

Doesn't work because

---

# o??v???y

o??v???y
00000000
01010101
01201201
01230123
01234012
01234501
01234560
01234567

o column is all 0, so 0=o

o??v???y
ooo*o*oooo X
o1o1o1o1
o12*o*12o1 X
o123o123
o1234o12
o12345o1
o123456*o* X
o1234567

delete any lines that are incompatible
line is incompatible if it has an o where another char must be

o??v???y
o1o1o1o1 X (v=y=1)
o123o123 X (v=y=3)
o1234o12 ✓ (v=3, y=2)
o12345o1 ✓ (v=3, y=1)
o1234567 ✓ (v=3, y=7)

v = 1, 3
y = 1, 2, 3, 7

at this point do we just pick v=1, see if y works (test 2, 3, 7), if not, pick v=3, see if y works (test 1, 2, 7), etc? and if multiple valid solutions, compare which is shorter (lowest index overall?)

actually no we can eliminate more
delete any lines where v === y (see X above)

o??v???y
o1234o12 ✓ (v=3, y=2)
o12345o1 ✓ (v=3, y=1)
o1234567 ✓ (v=3, y=7)

now all of these are valid solutions, pick the one with lowest indices overall

o1234o12 ✓ (v=3, y=2)

01234 -> length 5

# ??bg?v??

??bg?v??
00000000 X (b=0, g=0, v=0)
01010101 X (b=0, g=1, v=1)
01201201 X (b=2, g=2, v=2)
01230123 ✓ (b=2, g=3, v=1)
01234012 ✓ (b=2, g=3, v=0)
01234501 ✓ (b=2, g=3, v=5) these last ones are all the same, we only need to go as far as the last non-? char
01234560 ✓ (b=2, g=3, v=5)
01234567 ✓ (b=2, g=3, v=5)

delete any lines where 2 chars share an index

??bg?v??
01230123 <- length 4 ✓ .vbg aka bvbg
01234012 <- length 5
01234501 <- length 6
