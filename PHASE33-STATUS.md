# Phase 3.3 status

Working notes from the `claude-fixes` branch. Not committed to `main` yet.

## Starting state

Phase 3.3 (the "AI Governance Academy" advanced exam engine in `phase33.js` / `phase33-review.js`) was uncommitted, work-in-progress, and completely non-functional: every exam blueprint (25/50/100 questions) failed to assemble, and the Start button was permanently disabled.

Root cause: the question generator reused four generic answer templates across all 64 newly authored questions, varying only the actor/topic name. The engine's own quality-review logic correctly auto-quarantined 59 of those 64 questions, including **every** Domain I and Domain II question. Since all blueprints require a minimum number of Domain I/II questions, and the live pool had zero in either domain, no exam could ever be built.

The acceptance dashboard didn't catch this because two of its checks ("at least 100 validated questions", "all four domains represented") counted the full authored bank, quarantined questions included, instead of the usable live pool — so it reported "Passed" while the engine was fully broken.

## What was fixed

**Code bugs:**
1. `phase33.js` acceptance checks now count `liveBank` instead of `bank`, so they reflect what's actually usable.
2. `phase32.js` `buildAcademyExamExport()` hardcoded competency domain as `startsWith('D3') ? 'Domain III' : 'Domain IV'` — silently mislabeling every Domain I/II competency once they went live. Now derives domain from the actual per-question data.
3. `phase33-review.js` similarity scoring (used for originality/distinctiveness checks) compared raw single-word overlap with no stop-word removal, so any two options sharing common words like "the", "before", "require" scored as near-duplicates. Rewritten to strip stop-words and score on 3-word content-phrase (trigram) overlap. Short texts that can't form trigrams (e.g. matching-question choice labels) now only match on exact content-word equality, to avoid false positives from one shared generic word.
4. Added two defect checks the old metric couldn't catch: "correct option is the longest option" (answer-length bias) and "reused distractor archetype" (semantic wrong-answer patterns — e.g. "proceed because an agreement already exists" — reused across 3+ questions), via an extensible `ARCHETYPES` pattern list in `phase33-review.js`.

**Content — 15 of 59 quarantined questions rewritten** with scenario-specific options (an `AUTHORED_CONTENT` lookup in `phase33.js` overrides the generic template per topic):
- **Domain II** (10/20 quarantined questions fixed): all of `d2a` (Purpose compatibility, Data minimisation, Automated decisions, Sensitive data inference, Cross-border processing) and `d2b` (Training-data rights, Proxy discrimination, Consumer deception, Product safety, Competition concerns).
- **Domain I** (5/20 quarantined questions fixed): Automation bias, Emergent capability, Opacity and contestability, Scale of harm, Human-centric design — all `d1a`, chosen as the minimum the 25-question diagnostic blueprint needs (`Domain I: 5`).

Each rewritten question was iterated against the corrected scoring engine until originality/distinctiveness/integrity all cleared 90+, answer positions were checked and rebalanced (a first draft had all 10 Domain II questions defaulting to position A), reused distractor archetypes were diversified, and — per explicit review feedback — distractors were rewritten to state a plausible action neutrally rather than including a trailing clause that admits its own inadequacy (e.g. "...without changing X").

Confirmed via `phase32.js`'s `renderExamQuestion`: answer options render in stored array order with **no shuffle**. Whatever position an option holds in the data is exactly what a test-taker sees every time — so answer-position balance is a real integrity property, not cosmetic.

## Verified end-to-end

Ran the 25-question diagnostic through the actual UI (DOM interaction, not just calling internal functions): selected the diagnostic type, started the exam, answered all 25 questions across every format (single, multi, sequence, matching) via their real input controls, submitted, and read the results screen.

- **Result: 25/25 correct (100%), 0 unanswered, no console/runtime errors at any point.**
- Readiness model computed correctly: "Near Ready · 88%", blocked on "Two full simulations" and "Critical competencies ≥ 65%" (expected — a single 25-question attempt can't supply that evidence) and "Confidence reasonably aligned" (expected — the automated run didn't click confidence ratings, so it defaults to the fallback rate; a real user rating confidence would produce a different number).
- Acceptance dashboard auto-pass rate: 73% → 80% after this fix (the "25-question diagnostic works" criterion now passes).

## Current bank state

| | Live | Quarantined | Total |
|---|---|---|---|
| Domain I | 5 | 15 | 20 |
| Domain II | 10 | 10 | 20 |
| Domain III | 12 | 13 | 25 |
| Domain IV | 39 | 6 | 45 |
| **Total** | **66** | **44** | **110** |

- **25-question diagnostic: assembles and runs cleanly** (verified end-to-end above).
- **50-question mock and 100-question full simulation: still blocked.** They need `Domain I: 10/20` and `Domain II: 10/20` respectively — still short.

## Known follow-up (not addressed this session, flagged not fixed)

The corrected similarity algorithm now also surfaces genuine (if often modest, 75–89 score) originality overlap between **12 pre-existing Phase 3.1/3.2/3.3 questions** that predate this session — e.g. two closely related model-selection questions, and a matching question sharing technical-term labels with a related single-format question. This is real content debt but was out of scope for "fix Phase 3.3"; it wasn't introduced by this session's changes.

## Next steps

1. Rewrite the remaining 15 quarantined Domain I questions (`d1a`: 2 left — Probabilistic output, Responsible AI trade-offs; `d1b`: 7; `d1c`: 6) to unblock the 50/100-question blueprints' Domain I requirement.
2. Rewrite the remaining 10 quarantined Domain II questions (`d2c`, `d2d`, 5 each).
3. Rewrite the remaining 13 quarantined Domain III questions and 6 quarantined Domain IV questions.
4. Once all domains clear their 50/100-question minimums, re-run the end-to-end check on the 50- and 100-question blueprints (same method as the 25-question run above).
5. Decide whether to address the 12 pre-existing flagged questions from Phase 3.1/3.2/3.3, or leave them as known debt.
6. Nothing on this branch has been pushed to GitHub or merged to `main` yet — that's a separate decision for whenever the content work is far enough along to ship.
