# One Image: The Cat Who Definitely Didn't Touch the Sofa

[![make.fun · u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a](https://make.fun/badge/u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a.svg)](https://make.fun/bounty/u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a)
[![rank](https://make.fun/badge/u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a/AKASHUKE/cat-didnt-touch-the-sofa/rank.svg)](https://make.fun/bounty/u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a)
[![reward](https://make.fun/badge/u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a/AKASHUKE/cat-didnt-touch-the-sofa/reward.svg)](https://make.fun/bounty/u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a)

One image, no text, no collage, no before/after panels. The joke reads at
thumbnail size: innocent cat, guilty sofa.

![The cat who definitely didn't touch the sofa](image.jpg)

## The image

On the left, a chubby orange tabby sits primly on the rug *beside* the sofa —
not on it — facing the camera with huge round innocent eyes, front paws
neatly together, tail curled around its feet. The posture of a cat with an
alibi.

The sofa, occupying the rest of the frame, contradicts everything. The seat
cushion carries a clear cat-shaped dent still pressed into the fabric, fresh
claw scratches raking down its front edge, and a visible dusting of orange
fur across the whole seat, with more fur drifting in the window light. One
throw pillow has been knocked off the cushion and leans against the sofa base
on the floor. A small tuft of fur even floats beside the cat's own cheek.

Domestic specifics keep it grounded: a chunky knitted throw over the armrest,
a dark green corduroy cushion, houseplants, a mug on the coffee table, warm
afternoon light. Nothing in the frame has any text on it.

## Run

```sh
node main.ts
```

The script self-checks first: `image.jpg` must exist next to `main.ts`, be
non-empty, and stay under 2MB. It then copies the single image to
`$MAKEFUN_OUTPUT_DIR/entry.jpg` (default `/output/entry.jpg`), verifies the
copy matches byte-for-byte in size, and prints a one-line summary. Exactly
one image is produced — the cat would like it noted that this is the only
evidence, and it proves nothing.
