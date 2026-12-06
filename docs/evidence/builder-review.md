# Independent planning review — 2026-12-06

Tool: OpenAI Codex collaboration subagent. Agent: design_builder_check. Model family inherited GPT-6; exact variant not exposed by tool. This is a design-only review, not T7 implementation review or a teacher checkpoint.

## Exact prompt

You are a software engineer receiving a proposed design for later implementation. Read the project docs/03_design.md and docs/threat-model.md. Follow brainstorming skill builder-check: report only questions still needed to plan this well where a wrong guess matters, ranked by importance. Skip decisions explicitly left to builder and reasonable routine choices. Do not implement or modify files. If nothing important is left say 'nothing important left'. The user explicitly requires no website code until Checkpoint 1 approval; content gaps are already pending user input. Focus also on InfinityFree auth storage fallback and no-JS language behavior. Return exact full review text for genuine evidence.

The dispatched prompt used the absolute local project path to those same files; that environment-only path is omitted here. The review response below is complete.

## Complete response

1. Must language changes preserve the current section when JavaScript is disabled, or is exact section preservation a JavaScript enhancement? The design promises both server-rendered language links and current-fragment preservation, but URL fragments are never sent to PHP. A single header language group cannot dynamically preserve the visitor’s current fragment without client code. This affects FR-08 and the no-JavaScript acceptance test; specify the fallback behavior before implementation.

I reviewed the design and threat model only; no implementation or hosted behavior was checked. Authentication remains conditional on verifying the hosting boundary.

## Decision and verification

Accepted as a design correction. FR-08 and AC-04 now specify the JS enhancement and no-JS fallback, matching the technical boundary. No runtime claim is made. No other important planning question was reported.
