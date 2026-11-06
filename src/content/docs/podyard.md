---
title: "Podyard"
description: "Read-only visibility into your EKS clusters, with Slack alerts that tag the person responsible."
---

An alternative to a cluster dashboard, built around three ideas: see everything across many AWS accounts, be told once when something fails, and watch each cluster as a live isometric simulation. It only reads from your clusters.

| | |
|---|---|
| Stack | Go, React 18, Vite, TypeScript, Kubernetes, Prometheus, Slack |
| Status | In development, not published yet |
| Links | Source not published yet |

## What it does

**See everything.** Clusters across many AWS accounts, nodes, pods, why a pod crashed in plain language, events, logs, and CPU and memory both live and from Prometheus.

**Get told once.** One Slack alert per failing workload, tagging the owner you configured in the app, with the cause, recent logs and a link. It replies in the thread when the problem resolves.

**Watch it live.** An isometric digital twin of each cluster: nodes as racks, pods as crates, crashes you can see, a 30-minute replay, and a wall-screen mode.

## Safe by design

**Read only.** The hub never changes a cluster. It reads through your own kubeconfig, so any cluster kubectl can reach works, EKS included.

**Sign-in limited to your domain.** Google sign-in is restricted to your organisation, and every change inside the app is audited.

**Secrets are masked.** Secrets that appear in logs are redacted before they are shown or sent.

**Local mode has no login, on purpose.** The no-login mode only runs on localhost, and keeps its data in a file in your home directory.

## How it is organised

The backend is a Go service with one package per concern, and the web app is embedded into the binary.

| Package | Job |
|---|---|
| kube, clusters, discover | Talk to clusters and find them across accounts |
| awsauth, auth | AWS access and sign-in |
| obs, prom | Live and historical metrics |
| alert, slack | Decide when to alert, and the thread behaviour |
| redact | Masks secrets that show up in logs |
| secure | HTTP middleware that hardens the hub against browser-based abuse |
| store, api, webui | Persistence, the HTTP API and the embedded front end |

## Trying it locally

Backend checks are go vet and go test with the race detector. The front end runs the TypeScript compiler and Vitest, including a headless render test.

```
./scripts/dev.sh                    # http://localhost:18099
./scripts/dev-register.sh           # lists your kube contexts
./scripts/dev-kind.sh               # local practice clusters with deliberately broken workloads
```
