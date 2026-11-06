---
title: "Email Engine"
description: "An email pipeline on raw Kafka, built to stay correct when things fail."
---

A deliberately small email service whose real subject is Kafka behaviour: manual offsets, retries as state transitions, a dead letter queue, backpressure through lag and replay. It uses plain consumers and producers, so nothing is hidden behind a framework.

| | |
|---|---|
| Stack | Java, Apache Kafka, Docker Compose, MailHog |
| Status | Exploration project, runs locally |
| Licence | MIT |
| Links | [Source on GitHub](https://github.com/Rajshah1103/email-engine-kafka) |

## The flow

A REST call becomes a message. Four workers move it through topics, and each worker has one decision to make.

| Topic | Purpose | Partitions |
|---|---|---|
| email.requests | Ingress from the REST API | 3 |
| email.outbound | Validated emails ready to send | 3 |
| email.retry | Transient failures | 3 |
| email.dead | Dead letter queue | 1 |
| email.invalid | Validation failures | 1 |

## The workers

**Producer.** Takes the REST request, adds a message id and an idempotency key, and writes to email.requests.

**Validator.** Stateless. Valid requests go to email.outbound, invalid ones to email.invalid.

**Sender.** Performs the side effect. Transient failures go to email.retry, permanent ones to email.dead. Enforces idempotency by message id. MailHog is the local SMTP sink.

**Retry.** Reads retry metadata from headers, applies backoff, and routes back to outbound or, once retries are exhausted, to the dead letter queue.

## Decisions worth reading

**Offsets commit last.** Auto-commit is off. An offset is committed only after processing and after the downstream message is produced, which gives at-least-once delivery and safe replay.

**Retries are transitions.** A retry is a message moving to another topic with metadata, not a loop inside a worker. The state of a message is visible in Kafka itself.

**Lag is a signal.** A slow consumer builds lag instead of dropping data. Backoff slows consumers, not Kafka, and the lag drains on its own.

**Partition by recipient.** The key is the recipient email, so ordering holds per recipient and retries and replays land on the same partition.

**Idempotent twice over.** The producer has idempotence enabled to stop duplicate writes on retry. The sender also checks the message id, so a replay does not send the same email again.

## Failures it is meant to survive

A consumer crashing mid-batch, a broker restart, a slow consumer causing lag, an offset reset with full replay, and duplicate delivery.

```
docker-compose up

# MailHog UI: http://localhost:8025
kafka-consumer-groups --describe --group sender-group
```
