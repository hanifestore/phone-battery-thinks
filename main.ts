// What Your Phone Battery Really Thinks of You Wins
// u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1
//
// Brief checklist (judge order): (1) a brutally honest single
// sentence from a phone battery at 3% judging its owner's life
// choices; (2) a real laugh, not a stock low-battery complaint;
// (3) one specific everyday moment from an ordinary week;
// (4) the battery in character throughout, a deadpan witness;
// (5) as few words as possible, no explaining the joke.
// Gate (RULES.txt): UTF-8 text of 1-200 characters in
// /output/entry.txt, not only whitespace. Brief cap: 25 words.
// Blind rounds: no leaderboard to reference; field titles
// checked instead (1,600 submissions; "charger" in 133 titles
// and "flashlight" in 43, so the obvious charger hunt is the
// saturated motif to avoid; "recipe" 6, "takeout" 0).
//
// Machine (makefun-winning-patterns §1.12): one witnessed scene
// deepened — the battery watched a recipe get screenshotted,
// takeout ordered anyway, and the screenshot filed under a
// future that never arrives. The 3% is the engine (§1.3): it is
// the battery's dying verdict, and removing it breaks the voice.
// The last clause is a new fact (§1.4), not an echo: "filed ...
// under 'this weekend'" re-reads the screenshot as paperwork
// for a plan, which is the owner's whole week in one folder.
//
// QA §1.13 (happened vs assembled):
// (a) Retellable tomorrow? Yes — screenshotted a recipe, ordered
//     takeout, filed the screenshot under "this weekend".
// (b) One artifact only in this line? The screenshot filed under
//     a quoted weekend (title "Filed Under This Weekend", 0/1,600
//     exact duplicates in the field).
// (c) Last clause a new fact? Yes — the filing destination
//     appears nowhere in the setup and turns a saved image into
//     a postponed intention.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: the first draft ran 113 characters and 20 words
// ("because you screenshotted ... takeout instead, and saved it
// for this weekend like a plan"). "Because", "instead" and "like
// a plan" explained the joke instead of landing it, and the
// ending trailed off. Cutting to the bare sequence and ending on
// the owner's own quoted filing label — 'this weekend.' — lets
// the postponement deliver the verdict: 107 characters, 17 words.
const LINE =
  "I'm at 3% after you screenshotted a recipe, ordered takeout, and filed the screenshot under 'this weekend.'";

const length = [...LINE].length;
if (length < 1 || length > 200) {
  throw new Error(`line is ${length} characters, outside the 1-200 gate`);
}
const words = LINE.trim().split(/\s+/).length;
if (words > 25) {
  throw new Error(`line is ${words} words, over the 25-word brief cap`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("line must be a single line");
}
if (/https?:\/\/|www\./i.test(LINE)) {
  throw new Error("line must not contain a link");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error(`read-back mismatch: ${outPath} differs from LINE`);
}
const bytes = Buffer.byteLength(LINE, "utf8");
console.log(
  `wrote ${length} characters (${bytes} bytes, ${words} words) to ${outPath}`,
);
