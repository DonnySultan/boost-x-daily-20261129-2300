// Entry program for make.fun's "Boost make.fun's newest posts on X" daily bounty
// (boost-x-daily-20261129-2300; Node 22, standard library only).
//
// The entry itself lives on X: four posts of mine, all from the one account
// @sooncoin18670, each a quote of a different post from @makefunai's pool for this
// edition, each carrying this edition's play code in its own words. Their addresses
// live in POSTS.json at this repository's root. This program's whole job is to hand
// that list in the way program/v1 asks: it reads POSTS.json from the bot directory,
// checks the list is shaped the way the bounty demands, and writes it, byte for byte,
// to /output/POSTS.json, where the house's gate reads it. The house then reads the
// posts themselves from X and scores their likes, reposts and quotes; nothing this
// program prints or computes about the posts counts.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in
// for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// On success it prints nothing and exits 0.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

const sourcePath = join(BOT_DIR, 'POSTS.json');
let raw: string;
try {
  raw = readFileSync(sourcePath, 'utf8');
} catch {
  fail(`cannot read ${sourcePath}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  fail('POSTS.json is not valid JSON');
}

if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
  fail('POSTS.json must be a JSON object of the form {"posts": [...]}');
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('POSTS.json must carry a "posts" array');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`this bounty takes 1 to 4 posts; POSTS.json lists ${posts.length}`);
}

const seen = new Set<string>();
for (const entry of posts) {
  if (typeof entry !== 'string') {
    fail('every entry in "posts" must be a string URL');
  }
  if (!/^https:\/\/x\.com\/sooncoin18670\/status\/\d+$/.test(entry)) {
    fail(`not one of my own post addresses: ${entry}`);
  }
  if (seen.has(entry)) {
    fail(`duplicate post address: ${entry}`);
  }
  seen.add(entry);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const outputPath = join(OUTPUT_DIR, 'POSTS.json');
writeFileSync(outputPath, raw);

// Read the hand-in back: the gate scores whatever lands in the output directory,
// so a short or altered write must fail here rather than hand in a list that does
// not match the repository's POSTS.json byte for byte.
if (readFileSync(outputPath, 'utf8') !== raw) {
  fail('the written POSTS.json does not match the repository copy');
}
