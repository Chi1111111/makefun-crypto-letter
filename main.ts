// The letter a friend needs after a first crypto mistake.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Hey. I know that sick, hollow feeling — staring at the transaction hash like it might change its mind. It won't, and that's not because you're stupid; it's because crypto punishes one tired click the way banks forgive ten. I lost money the same way, sending to the wrong network at 1 a.m. The honest lesson: slow is fast here — test with $5 first, every single time, no exceptions for confidence. You're still the same person you were yesterday, just with expensive tuition paid. Don't chase it back tonight. Eat, sleep, and tomorrow we'll set up a hardware wallet and a checklist together. I'm here.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
if (readFileSync(outPath, "utf8") !== entry) {
  throw new Error("entry.txt read-back mismatch");
}
console.log(entry);
