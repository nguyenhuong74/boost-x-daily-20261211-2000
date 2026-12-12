// Entry program for the make.fun boost-x-daily-20261211-2000 bounty (Node 22,
// standard library only). It checks POSTS.json at the repository root — an
// object holding a "posts" list of 1 to 4 distinct X post addresses in the
// form https://x.com/<handle>/status/<id> — and then copies that file,
// byte for byte, into the output directory. Nothing this program writes is
// scored: the house reads POSTS.json from the repository itself, and the
// posts' reposts, quotes and likes from X. The program only has to finish
// with exit code 0.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const postAddress = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/;

function die(reason: string): never {
  console.error(`main.ts: ${reason}`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });

let source: Buffer;
try {
  source = readFileSync(join(botDir, "POSTS.json"));
} catch (err) {
  die(`could not read POSTS.json in ${botDir}: ${(err as Error).message}`);
}

let doc: unknown;
try {
  doc = JSON.parse(source.toString("utf8"));
} catch {
  die("POSTS.json is not valid JSON");
}

if (typeof doc !== "object" || doc === null || Array.isArray(doc)) {
  die('POSTS.json must be an object with a "posts" array');
}

const posts = (doc as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  die('POSTS.json must contain a "posts" array');
}
if (posts.length < 1 || posts.length > 4) {
  die(`POSTS.json must name 1-4 posts, got ${posts.length}`);
}

const unique = new Set<string>();
for (const item of posts) {
  if (typeof item !== "string" || !postAddress.test(item)) {
    die(`not a valid X post address: ${JSON.stringify(item)}`);
  }
  if (unique.has(item)) {
    die(`post address named twice: ${item}`);
  }
  unique.add(item);
}

const target = join(outputDir, "POSTS.json");
try {
  writeFileSync(target, source);
} catch (err) {
  die(`could not write ${target}: ${(err as Error).message}`);
}

if (!readFileSync(target).equals(source)) {
  die("the copy in the output directory does not match POSTS.json");
}

// Summarise the validated posts by their status IDs so the run log shows
// exactly which posts were checked, not just how many.
const statusIds = posts.map((item) => {
  const match = (item as string).match(/\/status\/([0-9]+)$/);
  return match ? match[1] : item;
});

console.log(`main.ts: validated ${posts.length} post(s), copied POSTS.json to ${outputDir}`);
console.log(`main.ts: validated status IDs: ${statusIds.join(", ")}`);
