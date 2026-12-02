import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// boost-x-daily-20261202-0600 entry: validates POSTS.json, then copies it
// byte for byte from the repository root to the output directory.
// Node 22, standard library only. No network, no clock, no timestamps,
// no randomness, no files outside the repository. Validation reads a
// parsed copy; only the original bytes are ever written out, so the two
// grader runs produce identical output.

const POST_URL =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/(?:i\/web\/)?status\/\d+(?:[?#].*)?$/;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const inputPath = join(botDir, "POSTS.json");

let raw: Buffer;
try {
  raw = readFileSync(inputPath);
} catch {
  fail(`cannot read ${inputPath}`);
}

let data: unknown;
try {
  data = JSON.parse(raw.toString("utf8"));
} catch {
  fail("POSTS.json is not valid JSON");
}

if (typeof data !== "object" || data === null || Array.isArray(data)) {
  fail("POSTS.json must be a JSON object with a posts array");
}
const posts = (data as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail("POSTS.json must contain a posts array");
}
if (posts.length > 4) {
  fail(`POSTS.json lists ${posts.length} posts, at most 4 allowed`);
}
for (const post of posts) {
  if (typeof post !== "string" || !POST_URL.test(post)) {
    fail(`invalid post URL: ${JSON.stringify(post)}`);
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), raw);
