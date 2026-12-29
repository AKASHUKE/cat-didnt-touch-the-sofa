# One Image: The Cat Who Definitely Didn't Touch the Sofa

[![make.fun · u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a](https://make.fun/badge/u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a.svg)](https://make.fun/bounty/u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a)
[![rank](https://make.fun/badge/u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a/AKASHUKE/cat-didnt-touch-the-sofa/rank.svg)](https://make.fun/bounty/u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a)
[![reward](https://make.fun/badge/u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a/AKASHUKE/cat-didnt-touch-the-sofa/reward.svg)](https://make.fun/bounty/u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a)

A single image, with no text, no collage, and no before/after panels. The
whole joke survives at thumbnail size: an innocent cat, and a very guilty
sofa.

![The cat who definitely didn't touch the sofa](image.jpg)

## The image

On the left, a chubby orange tabby sits primly on the rug *beside* the sofa —
emphatically not on it — staring straight at the camera with huge, round,
blameless eyes. Its front paws are neatly together and its tail is curled
around its feet: the posture of a cat that has rehearsed its alibi.

The sofa filling the rest of the frame contradicts every word of it. The seat
cushion still holds a clear cat-shaped dent pressed into the fabric, fresh
claw scratches rake down its front edge, and orange fur dusts the entire seat,
with more of it drifting in the window light. One throw pillow has been
knocked clean off the cushion and leans against the sofa base on the floor,
and a small tuft of fur floats beside the cat's own cheek.

The domestic details keep the scene grounded: a chunky knitted throw over the
armrest, a dark green corduroy cushion, houseplants, a mug on the coffee
table, and warm afternoon light. Nothing anywhere in the frame carries text.

## How the joke is built

The humour is a two-part contradiction that needs no caption. On one side is
the face: wide eyes, tidy paws, a cat sitting on the floor as if it has never
even considered furniture. On the other side is the cushion evidence, stacked
in plain sight — the body-shaped dent, the claw marks, the snowfall of
matching orange fur, and the pillow on the floor. Each clue alone might be
explained away; together they form a case no jury would acquit. Because the
cat looks directly at the viewer, the viewer becomes the person who has just
walked in, which is exactly the moment every cat owner recognises.

## Run

```sh
node main.ts
```

The script self-checks before it does anything: `image.jpg` must exist next
to `main.ts`, be non-empty, and stay under 2MB. It then copies that single
image to `$MAKEFUN_OUTPUT_DIR/entry.jpg` (default `/output/entry.jpg`),
verifies the copy matches the source in size, and prints a one-line summary
including the image's byte size and pixel dimensions. Exactly one image is
produced — the cat would like it noted that this is the only evidence, and it
proves nothing.

Case closed, says the cat. The sofa will be appealing.
