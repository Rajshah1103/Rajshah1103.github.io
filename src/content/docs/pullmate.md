---
title: "PullMate"
description: "A CLI that keeps every git repository you care about up to date."
---

PullMate pulls your repositories when the laptop starts and at times you choose. It updates every local branch, not only the checked-out one, and tells you what actually changed.

## Install

```bash
npm install -g pullmate
pullmate init
```

| | |
|---|---|
| Stack | JavaScript, Node.js, launchd, cron and Task Scheduler |
| Status | Published on npm |
| Licence | MIT |
| Links | [Source on GitHub](https://github.com/Rajshah1103/PullMate), [npm](https://www.npmjs.com/package/pullmate) |

## Why it is safe to leave running

**Fast-forward only.** It never creates a merge commit or rewrites history.

**Dirty repositories are skipped.** A repository with uncommitted changes is left alone, with a hint that says why.

**Honest reporting.** It reports "updated" only when commits changed, and notifies you on an update or a failure.

## What it does

**Startup and schedules.** Pulls at login and on named schedules. Uses launchd on macOS, cron or autostart on Linux and Task Scheduler on Windows.

**All branches.** Every local branch is updated from its remote counterpart.

**Groups and hooks.** Tag repositories as work or personal and sync one group with --group. Run your own commands before or after each pull.

**Visibility.** status checks every repository without pulling, doctor validates paths, remotes and scheduling, logs follows the sync log, dashboard is a live terminal table and stats shows weekly and all-time numbers.

## Commands

| Command | What it does |
|---|---|
| pullmate init | Interactive setup that scans for git repositories |
| pullmate add <path> | Track a repository, optionally with --group |
| pullmate status | Behind, ahead, dirty or diverged, for every repository |
| pullmate schedule add <name> <HH:MM> | Add a named schedule |
| pullmate doctor | Health check of config, repositories and scheduling |
| pullmate dashboard | Live terminal dashboard |
