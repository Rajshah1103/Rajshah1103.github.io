---
title: "RoleRadar"
description: "Job discovery, and applications that never go out without your approval."
---

A local app that collects jobs from several sources, matches them to each person's profile, and fills application forms only after you approve that exact application. One app holds many profiles, each isolated from the others.

| | |
|---|---|
| Stack | Go, htmx, AWS Lambda and S3, Headless Chrome, Chrome extension |
| Status | In development, not published yet |
| Links | Source not published yet |

## How people use it

**Profiles.** Create a profile in the browser. Profiles are isolated: separate jobs, scores, approvals, daily cap, duplicate guard and extension token. A profile and all its data can be deleted from its page.

**Resumes.** Upload PDFs or DOCX files, several per person if they apply for different kinds of role. They are stored on this computer only.

**Review what was read.** RoleRadar reads the resume locally and drafts contact details, facts and suggested roles. Nothing is saved until the person edits it and confirms it is true. An optional button asks Claude for a cleaner draft, and every fact it proposes must quote the resume. Anything with an invented number or quote is dropped.

**Searches.** One search per kind of role: roles, locations, titles to exclude. The collector fetches once for the union of everyone's searches so sources are not called again per person.

## Safety rules, enforced in code and tests

**Approval is bound to the exact application.** The job, the URL, the resume file, the answers and the declarations. Approvals are single use and expire.

**Own data only.** A person can only use their own resumes and approvals.

**It stops rather than guesses.** A CAPTCHA, a login, an unapproved required question or a changed form stops the run for the person to handle.

**Narrow auto-submit.** Only public Greenhouse and Lever forms can submit automatically. Everything else is a manual hand-off.

**No blind retries.** An unclear result after the submit click is never retried. A kill-switch file stops all submissions, and a per-profile daily cap and duplicate guard sit in front of every submit.

**Dry run by default.** The headless browser fills forms and takes screenshots without submitting until you explicitly turn live mode on.

## Pieces

| Piece | What it is |
|---|---|
| Collector | Greenhouse, Lever, Adzuna, Google Jobs through SerpApi, and email files. Deduplicated, idempotent, with immutable batches. |
| Storage | Local files or S3 |
| Cloud | A scheduled Lambda, a private bucket, an alarm and a budget limit, deployed from a template |
| App | Profiles, resume upload, review, approval, and search links for other portals |
| Submission gate | Kill switch, per-profile cap, duplicate guard |
| Browser submitter | Headless Chrome for public Greenhouse and Lever forms |
| Matching | Uses the Claude CLI, per profile |
| Extension | A Chrome extension that talks to the app |

## Limits

It is a local app for people sharing one computer, with no login. A hosted version for people on different devices would need accounts and secure hosting, which are not built. Scanned or image-only PDFs and legacy .doc files cannot be read, so people type their details instead.
