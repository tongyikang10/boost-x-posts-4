// Entry for make.fun's Boost X bounty (boost-x-daily-20261213-2000), Node 22, standard library only.
// The entry itself is four quote posts on X, each quoting a different one of @makefunai's newest posts,
// each carrying @makefunai and the play code makefun-organ-medal-amulet, with the originals liked.
// This program validates POSTS.json and copies it to the output directory, which is all it has to do;
// the house reads POSTS.json from the repository and the posts' counts from X.
//
// Local run: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
const parsed = JSON.parse(raw) as { posts?: unknown };
if (!Array.isArray(parsed.posts) || parsed.posts.length === 0 || parsed.posts.length > 4) {
  console.error('POSTS.json must list between 1 and 4 post addresses');
  process.exit(1);
}
const posts = parsed.posts as string[];
if (new Set(posts).size !== posts.length) {
  console.error('POSTS.json lists the same post twice; each post must answer a different make.fun post');
  process.exit(1);
}
const handles = new Set<string>();
for (const post of posts) {
  const match = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/\d+$/.exec(post);
  if (!match) {
    console.error(`POSTS.json entry is not an X post address: ${post}`);
    process.exit(1);
  }
  handles.add(match[1].toLowerCase());
}
if (handles.size !== 1) {
  console.error('POSTS.json posts must all come from one X account');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
