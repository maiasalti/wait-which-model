---
type: Protocol
title: Daily Sweep Protocol
description: An unattended run of the existing protocols that validates its work and pushes straight to main.
tags:
- protocols
generated:
  by: human:maia
  at: '2026-08-14T02:42:48Z'
---

# Daily Sweep Protocol

**Trigger:** launchd, weekdays at 10:30 local (`com.waitwhichmodel.daily-sweep`).
**Runner:** `scripts/daily-sweep.sh`.
**Design:** `docs/superpowers/specs/2026-08-06-daily-sweep-design.md`.

An unattended run of the existing protocols that **pushes straight to `main`** once the
integrity check, `npm test` and `npm run build` pass (Maia, 2026-12-16; it used to open a
pull request). Pushing to `main` deploys the site.

A push that adds models feeds the subscriber email (see `AGENTS.md` → Notifications), which
is capped at one per calendar week — so a wrong model can reach subscribers with no human
review. Read each sweep commit's report (`git log`, or `logs/sweep-report-YYYY-MM-DD.md`)
the same day and correct anything wrong before the weekly email goes out.

## Cadence

Weekdays only. The laptop is shut at weekends, so a Saturday job would either never run or
fire late on Monday and collide with Monday's own sweep.

| Day | Jobs | Directory job |
|---|---|---|
| Mon | health · models · news | image-models |
| Tue | health · models · news · **stats** | video-models |
| Wed | health · models · news | agents · world-models |
| Thu | health · models · news · **stats** | harnesses |
| Fri | health · models · news | features · voice-models |

News runs with every model scan (Maia, 2026-12-16; it used to be Monday only).

Job selection lives in `scripts/lib/sweep-jobs.js` (tested). A directory job runs only once its
key is listed in `ENABLED_DIRECTORY_JOBS` there, which the stage that ships its protocol and data
switches on (design: `docs/superpowers/specs/2026-10-09-directory-expansion-design.md`).

## The jobs

| Job | Does | Protocol |
|---|---|---|
| `health` | Integrity check, then `frontier-status.js --apply` and `frontier-reigns.js --apply`. Flags anything inconsistent or unsourced. | `FRONTIER_STATUS_PROTOCOL.md` |
| `models` | Finds frontier models released since the newest `releaseDate` and not yet tracked. Adds the company too if the lab is untracked — colour must pass `palette-check.js`, logo per `lib/logos.ts` conventions. | `NEW_MODEL_RELEASE_PROTOCOL.md` |
| `stats` | Fills null cells, skipping anything already in the gap ledgers. | `STATS_FILLER_PROTOCOL.md`, `MODEL_SPECS_PROTOCOL.md` |
| `news` | All tracked companies, all categories, since the newest date in `news.json`. | `NEWS_SCAN_PROTOCOL.md` |
| `image-models` … `features` | One directory: adds entries released since its newest date, re-evaluates `notable`, re-checks null cells not already in `data/directory-gaps.md`. | `DIRECTORY_RELEASE_PROTOCOL.md` |

The news-scan protocol normally interviews Maia for scope. It cannot at 09:00, so the
scheduled scope is fixed as above.

## Guards

The run stops, quietly and without changing anything, when:

1. **It already ran today.** launchd fires missed jobs on wake; this stops a doubled run.
   Note the sharp edge: "ran" means *any* dated line in the log, including a `FAIL`, so a
   failed morning blocks every further attempt that day.
2. **It is a weekend.**
3. **The working tree is dirty.** Maia may have work in progress. A scheduled job must
   never stash, reset, or commit over it. This is the guard most worth preserving.
   Changes under `.obsidian/` are ignored by that check, because Obsidian rewrites its
   UI-state files whenever the vault is open and that blocked nearly every run in
   September 2026.
4. **The checkout is not on `main`** (Guard 3). The sweep checks out its own branch and
   restores the starting one afterwards. Started from a clean working branch on 2026-10-01,
   it committed that session's edits as a sweep and opened a PR with them. It now never runs
   from anything but `main`.

## Waiting for the network

`git fetch` is retried up to `FETCH_ATTEMPTS` (5) times with doubling backoff — 15s, 30s,
60s, 120s, about four minutes in total — before the run gives up with
`FAIL git fetch failed — no network after N attempts`. The job can fire while the laptop is
still waking, and a single attempt dies on `Could not resolve host: github.com`; combined
with guard 1 above, that failure used to cost the whole day. The retry is why the schedule
can sit at 10:30 rather than needing to be late enough to be safe.

## What it may and may not do

- It commits **only** on `auto/sweep-YYYY-MM-DD`, branched from `origin/main`.
- The research step runs with `git push`, `git commit` and `git checkout` **disallowed** —
  all git belongs to the script, not the model.
- It pushes to `main` **only** if the integrity check, `npm test` and `npm run build` all
  pass. The push is `auto/sweep-YYYY-MM-DD:main`, a fast-forward from the `origin/main` it
  branched from; if `main` moved during the run the push is rejected (never forced) and the
  work stays on the branch. The commit message body is the run's report, also copied to
  `logs/sweep-report-YYYY-MM-DD.md`.
- Found nothing → branch deleted, one log line, no commit.
- Failed → nothing pushed, `FAIL` in the log, and the work sits **committed** on
  `auto/sweep-YYYY-MM-DD` for inspection. The commit happens before validation
  precisely so a failure cannot leave uncommitted edits on `main` — which would
  trip guard 3 and stall every later run.

## Rules the research inherits

No special licence because it is unattended — if anything, the opposite. Unattended
research is where a fabricated figure is least likely to be caught, so:

- **Never a figure from memory.** Unverifiable cells stay `null` and go to
  `data/stats-gaps.md` or `data/spec-gaps.md`.
- **`predecessorId` needs an explicit replacement claim** in a primary source. Naming order
  is not evidence.
- **`status` is computed**, never hand-assigned.
- The report (the commit body) must state **what could not be verified**, not only what was found.

## Operating it

```bash
scripts/daily-sweep.sh --dry-run     # show today's jobs, touch nothing
tail -20 logs/daily-sweep.log        # what has been happening
launchctl list | grep waitwhichmodel # is it loaded?

# stop / start
launchctl unload ~/Library/LaunchAgents/com.waitwhichmodel.daily-sweep.plist
launchctl load   ~/Library/LaunchAgents/com.waitwhichmodel.daily-sweep.plist
```

Log lines look like:

```
2026-08-07 10:30  ok    nothing found (health models)
2026-12-17 10:30  ok    4 file(s) changed (health models news) — pushed to main 1a2b3c4
2026-08-11 10:30  SKIP  working tree dirty — refusing to touch a repo with uncommitted work
2026-08-12 10:30  FAIL  validation failed: tests — nothing pushed; work committed on auto/sweep-2026-08-12
2026-08-13 10:34  FAIL  git fetch failed — no network after 5 attempts over 225s
```

## Reviewing the sweeps

This is a real task, not a formality. With no PR gate, this after-the-fact read is the only
human check on unattended research reaching the live site. Read the "could not verify" section as carefully as the
findings — and check any non-null figure has a source cited.
