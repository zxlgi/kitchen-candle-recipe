import { mkdirSync, writeFileSync } from "node:fs";

const recipe =
  "Mahogany Teakwood, inspired-by kitchen candle (one 220ml jar). Wax: 200g soy wax. Fragrance 16g total (8% load): mahogany 6g, black teakwood 5g, dark oak 3g, frosted lavender 2g. Wick: CD-10 cotton wick (about 1g), centered and taped taut. Steps: melt wax to 75C in a double boiler; take off heat, stir fragrance in slowly at 65C for 2 minutes; cool to 55C, pour in one slow stream; leave undisturbed 24 hours, then cure 7 days before burning. Trim wick to 5mm before every burn, burn max 4 hours, never leave unattended, keep away from drafts, kids and pets. Original blend from the public notes only — not the proprietary formula.";

const limit = 1000;
if (recipe.length > limit) throw new Error(`too long: ${recipe.length}`);

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, recipe + "\n", "utf8");
console.log(`wrote ${recipe.length} chars`);
// candle recipe, checked against the 1000 character limit
