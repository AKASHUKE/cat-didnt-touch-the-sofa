// One Image: The Cat Who Definitely Didn't Touch the Sofa.
// Exactly one image. The cat sits beside the sofa, paws tucked,
// eyes wide with innocence. The cushion — cat-shaped dent, claw
// scratches, a snowfall of orange fur, one pillow knocked to the
// floor — tells the other story. No text, no collage, no panels.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "image.jpg");

if (!existsSync(source)) {
  throw new Error(`image.jpg is missing next to main.ts (${source})`);
}
const { size } = statSync(source);
if (size === 0) {
  throw new Error("image.jpg is empty");
}
if (size > 2 * 1024 * 1024) {
  throw new Error(`image.jpg is ${size} bytes, over the 2MB sanity limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.jpg");
copyFileSync(source, dest);

if (!existsSync(dest) || statSync(dest).size !== size) {
  throw new Error("copied entry.jpg does not match image.jpg");
}

console.log("The cat did not touch the sofa. The sofa disagrees.");
console.log(`entry.jpg written to ${dest} (${size} bytes, one image, no text)`);
