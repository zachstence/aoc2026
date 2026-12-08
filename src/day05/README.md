# 🎄 Advent of Code 2026 - day 5 🎄

## Info

Task description: [link](https://adventofcode.com/2026/day/5)

## Notes

### Part 2

- Need some ways of reducing the number of iterations
  - No backspace at start
  - No more than 4 appends
  - ??
  - Keep track of numbers we have reached and if we reach that number again, dont continue iterating there
- Some sort of tree / binary string representation of possible buttons to press?

e.g.
Buttons 1, 2, 3

              1                                2                                3

1 2 3 1 2 3 1 2 3
1 2 3 1 2 3 1 2 3 1 2 3 1 2 3 1 2 3 1 2 3 1 2 3 1 2 3

1 1 1 ...
1 1 1
1 2 3

Sort of what I was already doing except I had a lot of duplicates and was just skipping them

I wonder how many nodes a tree like this with 9 items has?

```txt
  9           9^1
+(9)*9       +9^2
+(9*9)*9     +9^3
+(9*9*9)*9   +9^4
...          ...
             +9^9
=435,848,049
```

How many can be skipped easily?

- Starting with backspaces
  assume backspace is 9
  9xxxxxxxx = 9^8
  99xxxxxxx = 9^7
  999xxxxxx = 9^6
  9999xxxxx = 9^5
  99999xxxx = 9^4
  999999xxx = 9^3
  9999999xx = 9^2 = 81
  99999999x = 9^1 = 9
  999999999 = 9^0 = 1

But wait its any number of button presses...

---

I think the fact that pressing a button that makes it go over 4 digits doing _nothing_ is a key hint.
What other cases does pressing a button do nothing?

- Append
  - Current has 4 digits
- Multiply
  - Current is 0
  - Result has >4 digits
- Divide

But this is just the same as not processing a number twice...

---

I wonder if the better way to go about this is instead focusing on each possible number we make and then making sure we press every button from that number, collect the new numbers we make, then press every button, etc

So start at 0, press every button

```txt
0 [9]    -> 9
0 [*9]   -> 0
0 [/2]   -> 0
0 [1->9] -> 0
0 [oct]  -> 0
0 [bksp] -> 0
```

9 is the only new number, now press every button on 9

```txt
9 [9]    -> 99
9 [*9]   -> 81
9 [/2]   -> 4
9 [1->9] -> 9
9 [oct]  -> 11
9 [bksp] -> 0
```

New numbers: 4, 11, 81, 99

etc, etc

We're done when we don't get any new numbers

