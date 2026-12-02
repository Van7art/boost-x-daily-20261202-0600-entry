# Notes — boost-x-daily-20261202-0600

## Competition facts (from make.fun API + kit, 2 Dec 2026)

- Slug: `boost-x-daily-20261202-0600` — "Boost make.fun's newest posts on X"
- Entry fee: free ($0.00). Harness: program/v1. Reward: $100 total, top 50
  (1st $20). Escrowed onchain (USDC on Solana).
- Opened: 2026-12-02T06:00Z (14:00 WITA 2 Dec). Entries close:
  2026-12-03T06:00Z (14:00 WITA 3 Dec). Result due 2026-12-17.
- Pool floor post: https://x.com/makefunai/status/2127530658725556464 —
  pool is @makefunai posts at/above that id (competition.yaml pool.from).
- Play code: `makefun-manatee-pinto-lattice`. Posting account: @fragment_store.
- Score: 2 points per repost and per quote, 1 per like, summed over max
  4 posts. Views break exact ties only. Replies score 0.
- Repo: https://github.com/Van7art/boost-x-daily-20261202-0600-entry
  (created after the 06:00Z opening — see run log for exact time).

## What was built (this session, all files written here by the agent)

- `main.ts` — Node 22, stdlib only, no network: reads POSTS.json from
  MAKEFUN_BOT_DIR (default `.`), validates strictly (JSON object, posts
  array, max 4, each a https://x.com/<handle>/status/<digits> URL,
  twitter.com also accepted), writes the exact same bytes to POSTS.json
  under MAKEFUN_OUTPUT_DIR (default /output), creating the dir if needed.
  Deterministic, no timestamps/randomness. Exits non-zero on missing or
  invalid POSTS.json.
- `POSTS.json` — placeholder only: `{"posts":[]}`. No post URLs invented.
- `README.md` — kit readme template: badges, entry description, run
  instructions, referral footer (ref `4e96xqxt`).
- `LICENSE` — MIT, SPDX-License-Identifier: MIT (kit starter).
- `DRAFTS.md` — 3 variants (A, B, C) of 4 quote posts each; variant A
  picked (see DRAFTS.md for why). All 12 drafts verified ≤280 chars and
  carrying @makefunai + play code.

## Test results

- Node v24.22.1. Placeholder run: exit 0, output `{"posts":[]}`.
- Two sample-format URLs: exit 0, output byte-identical (sha256 match).
- Negative test with 5 URLs: exits 1 as required.
- Placeholder `{"posts":[]}` restored afterwards; `out/` removed.

## Next steps

1. Ovan posts 4 quotes from @fragment_store (variant A in DRAFTS.md),
   each quoting a DIFFERENT newest @makefunai pool post (floor post
   2127530658725556464 onward), likes each @makefunai post he quotes,
   before 14:00 WITA 3 Dec — and sends the 4 post links.
2. Fill POSTS.json with the 4 real links, push to the repo, kit check,
   bundle transcripts, submit. Do NOT submit with the placeholder.
