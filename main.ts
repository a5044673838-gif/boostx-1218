// boostx-1218 entry program
//
// What this does, in plain terms:
//   The make.fun bounty asks for a small reproducible program alongside
//   the published posts. This script is that program. It reads the
//   POSTS.json manifest that lists the quote posts published for the
//   bounty, checks that the manifest is well formed, and then copies it
//   unchanged into the output directory so a grader can compare bytes.
//
// Environment:
//   MAKEFUN_BOT_DIR     where POSTS.json lives   (default: /bot)
//   MAKEFUN_OUTPUT_DIR  where the copy is written (default: /output)
//
// Rules enforced here:
//   - POSTS.json must exist and contain valid JSON.
//   - The JSON must be an object with a "posts" array.
//   - The array holds between 1 and 4 entries, all unique.
//   - Every entry matches https://x.com/<handle>/status/<digits>.
// Any violation prints a message to stderr and exits with status 1.
// On success the validated list is printed and the exit status is 0.
//
// Only the Node.js standard library is used, and nothing touches the
// network, so the run is fully deterministic and offline.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourcePath = join(botDir, "POSTS.json");
const targetPath = join(outputDir, "POSTS.json");

// A post URL is the canonical x.com status form: a handle made of
// letters, digits and underscores, then /status/, then the numeric id.
const POST_URL_PATTERN = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;

function fail(message: string): never {
  console.error(`boostx-1218: ${message}`);
  process.exit(1);
}

if (!existsSync(sourcePath)) {
  fail(`POSTS.json not found at ${sourcePath}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(sourcePath, "utf8"));
} catch (error) {
  fail(`POSTS.json is not valid JSON: ${(error as Error).message}`);
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  fail("POSTS.json must contain a JSON object");
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('POSTS.json must have a "posts" array');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`"posts" must contain between 1 and 4 URLs, found ${posts.length}`);
}

const seen = new Set<string>();
for (const [index, entry] of posts.entries()) {
  if (typeof entry !== "string" || !POST_URL_PATTERN.test(entry)) {
    fail(
      `posts[${index}] is not a valid post URL: ${JSON.stringify(entry)} ` +
        "(expected https://x.com/<handle>/status/<digits>)",
    );
  }
  if (seen.has(entry)) {
    fail(`posts[${index}] duplicates an earlier entry: ${entry}`);
  }
  seen.add(entry);
}

// Validation passed. Copy the manifest byte-for-byte (no re-serialising,
// so the output is identical to the input) and report what was checked.
mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, targetPath);

console.log(`Validated ${posts.length} post(s) from ${sourcePath}:`);
for (const entry of posts as string[]) {
  console.log(`  ${entry}`);
}
console.log(`Copied POSTS.json to ${targetPath}`);
