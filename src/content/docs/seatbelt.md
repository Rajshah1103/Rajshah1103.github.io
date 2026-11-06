---
title: "seatbelt"
description: "A Claude Code hook that suggests the right skill for each prompt, including skills you have not installed."
---

Claude already matches the skills you have installed. seatbelt covers the gap it cannot: skills that exist in your skills repo but are not installed on this machine. When one of those fits the prompt, the hint tells the agent to offer the install command.

## Install

```bash
# copy the folder to ~/.claude/skills/skill-seatbelt, then
export SEATBELT_GH_REPO=<owner>/<repo>   # the GitHub repo that holds your skills

# add to ~/.claude/settings.json
{
  "hooks": {
    "UserPromptSubmit": [
      { "hooks": [{ "type": "command", "command": "python3 -I /path/to/skill-seatbelt/scripts/route.py" }] }
    ]
  }
}
```

| | |
|---|---|
| Stack | Python, Claude Code hooks, BM25 ranking, GitHub CLI |
| Status | Early, offline tests pass |
| Links | [Source on GitHub](https://github.com/Rajshah1103/seatbelt) |

## How it works

**Discovery at hook time.** Skills are found from the GitHub branch you point it at, so there is no catalog to rebuild when a skill is added. The hook reads a local cache and never waits on the network. If the cache is missing or older than 15 minutes it starts a detached refresh: one conditional API call that returns 304 when nothing changed, then a re-fetch of only the SKILL.md files whose blob changed.

**Two ranking backends.** The default ranks offline with BM25 over skill names and descriptions, so no prompt leaves your machine and no API key is needed. An optional backend asks TypeSafe's Jev decision model instead, which sends the prompt text and skill descriptions to their API.

**Shadow first.** Shadow mode, the default, only appends what it would have chosen, its confidence and whether the skill is installed to a local log. Enforce mode injects a hint only when the choice is a real skill and the confidence clears a threshold.

**Two kinds of hint.** If the skill is installed, it adds a one-line nudge to use it. If not, it says so and gives the install command. If nothing fits, it says nothing.

## Decisions worth reading

**Fails open.** Any network, GitHub CLI or API error is silent and never blocks the prompt. A broken hook must not stop you working.

**Option order is shuffled.** With the Jev backend the order of candidate skills is shuffled on every call, because that model leans toward the first option.

**Scores are not probabilities.** Local scores are not calibrated, so the threshold has to be tuned against labeled prompts rather than trusted. A script scores a backend against your cases and reports accuracy per confidence band.

**Nothing configured, nothing fetched.** The skills repo is a required setting. Without it the refresh does nothing.

## Files

| File | Purpose |
|---|---|
| scripts/route.py | The hook. Shadow mode logs only; enforce mode injects a hint. |
| scripts/discover.py | Finds skills on GitHub, cached locally and refreshed in the background. |
| scripts/local_rank.py | The offline BM25 ranker. |
| scripts/run_eval.py | Scores a backend against labeled prompts, with accuracy per confidence band. |
| scripts/test_route.py | Offline tests that need no network, GitHub CLI or API key. |
| eval/cases.example.jsonl | The format for labeled prompts. Write your own before trusting a threshold. |

## Settings

| Variable | Default | Meaning |
|---|---|---|
| SEATBELT_GH_REPO | none, required | owner/name of your skills repo |
| SEATBELT_BACKEND | local | local (offline) or jev |
| SEATBELT_MODE | shadow | shadow logs only; enforce injects the hint |
| SEATBELT_THRESHOLD | 0.8 | Minimum confidence to inject |

## Status

The offline tests pass, and discovery has been run live against GitHub. It has not been run in shadow mode on a long stretch of real prompts, and the Jev backend has not been run against the live API.
