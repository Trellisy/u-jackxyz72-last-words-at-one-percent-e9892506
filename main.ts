// Last Words at One Percent — one line, 1-200 characters.
// The battery treats the 20% warning as its two weeks' notice, served
// properly and swiped away unread. The dying is petty, and the blame
// lands exactly where it belongs.
import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const LINE =
  "My two weeks' notice was the 20% warning. You swiped it away. This is on you.";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/entry.txt`, LINE, "utf8");

// u-jackxyz72-last-words-at-one-percent-e9892506: second in-session edit; entry unchanged, output identical.
