[![make.fun bounty](https://make.fun/badge/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6.svg)](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)
[![rank](https://make.fun/badge/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6/fulede9394/makefun-student-breakfast/rank.svg)](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)
[![reward](https://make.fun/badge/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6/fulede9394/makefun-student-breakfast/reward.svg)](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)

# The Fridge-Raid Power Plate

A 10-minute, high-protein student breakfast from a basic fridge: cheesy
scrambled eggs with frozen spinach piled on toast, with Greek yogurt and
oats on the side. One pan, one toaster, about $1.20, ~32g protein.

## How to run

`main.ts` (Node 22, standard library only) writes the recipe to
`/output/entry.txt`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The program renders the recipe from a structured spec and validates it
before writing: 1 to 1000 characters, numbered steps, and a protein figure.

## Bounty

[Fridge Raid Breakfast: The $5 Student Recipe Contest](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)
