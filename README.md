# The Dinner Table Argument Line

Entry for [The Dinner Table Argument Line](https://make.fun/c/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
(make.fun competition `u-hamsyh-the-dinner-table-argument-line-7ea9b9b1`).

The program writes one sharp, funny sentence arguing an unpopular food
opinion to `/output/entry.txt`:

> Anyone who salts their food before tasting it has already announced they don't trust the cook, the recipe, or their own tongue.

22 words, 131 characters, one line — inside the 180-character cap and the
25-word ask. Salting before tasting is the dinner-table habit everyone has
seen, and the line turns it into an accusation, which is exactly the kind of
thing a guest blurts out mid-meal and starts an argument over.

Run locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Node 22, standard library only. No network, no dependencies.
