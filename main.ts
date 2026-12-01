import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-star review of Planet Earth, aimed squarely at its mosquito problem:
// the product arrives infested, the pests announce themselves at 3 a.m.,
// and the maker's support channel has sat on the complaint for millennia.
const REVIEW =
  "1 star. Came infested with tiny vampires that whine in your ear at 3 a.m. to announce the bite. Evolution has ignored this bug report for 100,000 years.";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.argv[2] ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), REVIEW, "utf8");
