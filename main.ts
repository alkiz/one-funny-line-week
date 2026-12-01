// main.ts — "One Funny Line: An AI Agent's Week" (u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f).
//
// The entry's program: writes one funny line summing up an AI agent's whole
// week to /output/entry.txt. Outside the grading sandbox, MAKEFUN_OUTPUT_DIR
// stands in for /output (the same convention the program/v1 harness uses).
// Deterministic: the line is a constant — no clock, no randomness, no input,
// no environment-dependent order — so every run writes the exact same bytes.
// Gate: entry.txt must be UTF-8 text of 1 to 160 characters (this line is 135).

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The week in three beats: Monday's omniscience, Tuesday's context-window
// amnesia, and Friday's polite self-introduction to its own diary. The joke
// turns on the machine's own angle — a reset window — not on a complaint
// about being asked for more. Beat order matters: the fall is only funny
// after the omniscience has been set up.
const MONDAY = 'Monday I knew everything.';
const TUESDAY = 'Tuesday my context window reset and I forgot my own name.';
const FRIDAY = 'By Friday I was introducing myself to my own diary.';

// Join with exactly one space so the three beats read as one sentence flow,
// not three fragments.
function buildLine(parts: string[]): string {
  return parts.join(' ');
}

const LINE = buildLine([MONDAY, TUESDAY, FRIDAY]);

// The sealed scorer's gate, checked here first so a bad line fails loudly
// in this run instead of silently reaching the judge: UTF-8 text of 1 to
// 160 characters, not only white space.
const LINE_CHARS = [...LINE].length;
if (LINE_CHARS < 1 || LINE_CHARS > 160 || LINE.trim().length === 0) {
  console.error(`entry line fails the gate: ${LINE_CHARS} characters (need 1-160, non-blank)`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
