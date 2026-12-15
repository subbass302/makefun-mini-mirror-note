// Entry for "The Funniest One-Line Note You'd Stick on a Bathroom Mirror"
// (make.fun). Writes one line (1-140 characters) to /output/entry.txt:
// a warm, funny note to meet your own face with every morning.
import { mkdirSync, writeFileSync } from "node:fs";

const MIRROR_NOTE = `You have survived every bad day so far; brush your teeth like the undefeated champion you are.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", MIRROR_NOTE, "utf8");
