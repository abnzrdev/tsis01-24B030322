---
id: 2
date: 2026-12-06
tool: OpenAI Codex
model: GPT-6 family (inherited; exact variant not exposed by collaboration tool)
stage: planning
---
## Prompt summary

Independent builder review of proposed architecture and threat model, before implementation.

## Exact prompt

You are a software engineer receiving a proposed design for later implementation. Read C:\Users\abnzr\Documents\Codex\2026-12-06\new-chat\outputs\tsis01-24B030322\docs\03_design.md and docs\threat-model.md. Follow brainstorming skill builder-check: report only questions still needed to plan this well where a wrong guess matters, ranked by importance. Skip decisions explicitly left to builder and reasonable routine choices. Do not implement or modify files. If nothing important is left say 'nothing important left'. The user explicitly requires no website code until Checkpoint 1 approval; content gaps are already pending user input. Focus also on InfinityFree auth storage fallback and no-JS language behavior. Return exact full review text for genuine evidence.

## Complete response

1. Must language changes preserve the current section when JavaScript is disabled, or is exact section preservation a JavaScript enhancement? The design promises both server-rendered language links and current-fragment preservation, but URL fragments are never sent to PHP. A single header language group cannot dynamically preserve the visitor’s current fragment without client code. This affects FR-08 and the no-JavaScript acceptance test; specify the fallback behavior before implementation.

I reviewed the design and threat model only; no implementation or hosted behavior was checked. Authentication remains conditional on verifying the hosting boundary.

## Output used

Clarified fragment preservation in FR-08/AC-04 and docs/03_design.md.

## Problems found

Server-rendered header links cannot read a fragment, which is not sent in HTTP requests.

## Changes made

Specify JavaScript-enhanced fragment preservation and usable same-page/query/section navigation without JavaScript.

## Verification sources

docs/requirements.csv, docs/03_design.md and docs/evidence/builder-review.md. This is a genuine planning exchange, not an implementation/test/debug/refactoring exchange or teacher review.
