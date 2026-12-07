// Viral AI One-Line Jokes entry: writes the one-line joke to /output/entry.txt. Deterministic, offline, no randomness.
import { mkdirSync as mkViral, writeFileSync as wrViral } from "node:fs";
import { join as joinViral } from "node:path";

const viralJoke = "The AI passed the Turing test, then failed the vibe check by explaining the joke.";
const viralOutDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkViral(viralOutDir, { recursive: true });
wrViral(joinViral(viralOutDir, "entry.txt"), viralJoke + "\n", "utf8");
