---
title: "Notch Buddy"
description: "The Mac notch as a live hub, with a small buddy that tells you what needs you."
---

Hover the notch to see your running apps and what is inside them, jump to any window or browser tab in one click, or press Control-Option-Space and type to find anything that is open. When a build fails, a review lands or a meeting is about to start, a bubble appears. Claude Code and other AI coding tools get a live activity beside the notch while they work.

## Install

```bash
brew tap rajshah1103/tap
brew trust rajshah1103/tap
brew install --cask notch-buddy
```

| | |
|---|---|
| Stack | Swift 6, SwiftUI and AppKit, SwiftPM, macOS 14+, Apple silicon |
| Status | Released, version 1.0.0 |
| Licence | MIT |
| Links | [Source on GitHub](https://github.com/Rajshah1103/notch-buddy), [Release](https://github.com/Rajshah1103/notch-buddy/releases/tag/v1.0.0) |

![The open notch with a search for "pull" and two matching windows](/img/search.png)
*Search finds windows and browser tabs across Spaces. Sample data.*

![The Jenkins panel showing running builds with progress, a failure and recent passes](/img/jenkins.png)
*Jenkins: running builds with progress, failures first. Sample data.*

![The pull requests panel with review requests and your own pull requests](/img/github.png)
*Pull requests, with the state of their checks. Sample data.*

![A bubble from the notch saying the build broke](/img/bubble-build.png)
*A bubble when something needs you.*

## What it shows

**Windows and tabs.** Every running app with its windows. Chrome lists tabs grouped by window and profile. Search learns which results you pick, locally, and the history can be turned off or wiped.

**Claude Code.** Sessions and tokens used today, read from its local transcripts. While it works, the collapsed notch widens into a live activity, and it shows when a session is waiting for your approval.

**GitHub.** Review requests and the check state of your own pull requests, using a token or your existing gh login.

**Jenkins.** Running builds with a progress bar, failing jobs first, and what finished in the last day.

**Calendar.** The next meeting from the events already in the Calendar app, with a Join button for Meet, Zoom, Teams and Webex links.

**Gmail.** Your newest unread mail, read-only, loaded 20 at a time as you scroll.

## Connect anything

Anything that can run a command can put a bubble on the notch. The app listens on a Unix socket that only your user can open. There is no network port.

```
notchhub emit --source gitlab --headline "Pipeline failed" --detail main --tint "#FC6D26"
```

**emit.** One-off bubbles from a script, a cron job or a CI step.

**Connectors.** A folder with a connector.json and a script. The app runs the script on an interval, reads a JSON list, and shows it as its own chip and panel. Status changes become bubbles.

**agent.** Other AI coding tools report working, needs-approval, done or idle. Recipes cover Codex and Gemini CLI.

## How it is built

**Small modules with one job.** WindowEngine reads Spaces, windows and tabs and is the only place private macOS APIs live. NotchCore draws the panel and knows nothing about windows. GitHubKit, JenkinsKit, CalendarKit and GmailKit each talk to one service. ConnectorKit has no AppKit at all, so its parsing, limits and process runner are testable in isolation.

**Moments, not integrations.** Every source turns what happened into a moment with a headline, detail, mood and optional link. One center decides which bubble shows. Sources outside the app go through the same path, with their priority clamped so a script cannot outrank a real alert.

**Limits on the socket.** Messages are JSON lines of at most 16 KB, accepted at 20 per 10 seconds. Links must be http or https. Over-long lines are dropped whole rather than truncated.

**Limits on connectors.** A connector never runs until you switch it on. Scripts get a 20 second timeout, a 256 KB output cap, a minimal environment and their own folder as the working directory. Secrets live in the Keychain under the connector, and the first run is silent so it does not announce everything that already existed.

**Tracking other AI tools.** Sessions are tracked from their events and expire on their own: working after 20 minutes, waiting after 60, with at most 20 kept. A tool that crashes mid-task cannot pin the notch open.

**Quiet when idle.** Timers are armed only for the next thing that can expire, and the socket is event driven. Measured on my machine, idle CPU sits around 0.7 percent.

## Privacy

Tokens and secrets are stored in the macOS Keychain. Gmail access is read-only. Search learning stays on the Mac. Notch Buddy asks for Accessibility, Automation and Screen Recording only to read windows, tabs and previews, and Calendar only if you turn that on.

## Install notes

Requires an Apple silicon Mac on macOS 14 or later. The app is not notarized yet, so the cask clears the download quarantine when it installs. Recent Homebrew asks you to trust a third-party tap once, which is the second line above.
