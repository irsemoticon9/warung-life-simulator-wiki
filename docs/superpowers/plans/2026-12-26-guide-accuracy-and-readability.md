# Guide Accuracy and Readability Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Align confirmed guide claims with build 68 and improve table readability and verified contrast without redesign or deployment.

**Architecture:** Make localized edits to `data/guide.md` and `assets/css/style.css`, then add source-backed regression assertions in the existing Node test suite. Preserve current page structure, palette, and responsive layout.

**Tech Stack:** Markdown, CSS, Node.js built-in test runner.

**Spec:** `docs/superpowers/specs/2026-12-26-guide-accuracy-and-readability-design.md`

## Global Constraints

- Use build 68 source as authority; do not invent unsupported rules.
- Distinguish event-selection weight from a percentage chance.
- Keep the existing visual identity and avoid redesign.
- No deployment.

## Review Focus

- Contextual/probabilistic chance figures must not be stated as universal — assert guide wording for palak/CCTV and theft/CCTV.
- Photo-profile count must match the source list — assert ten new entries and guide count.
- Friday-only operational facts must remain accurate — assert operational guide table against verified facts.
- Dark muted text must meet 4.5:1 against its panel — calculate/lock the token relation in test.
- Mobile dense tables must not be globally reduced to 10px — assert table font floor/scroll treatment in CSS.

---

### Task 1: Correct source-backed guide claims

**Files:**
- Modify: `data/guide.md:2372–2378, 4167, 4171–4173, 5931, 6344–6348`
- Test: `tests/build68-accuracy.test.mjs`

- [ ] Add tests asserting current Friday-only clarification, non-universal event chance wording, and count of 10 new profile characters.
- [ ] Run `node --test tests/build68-accuracy.test.mjs` and confirm the new assertions fail against current copy.
- [ ] Revise guide wording: label “Senin/Jumat” as legacy quoted information and state current Friday rule; call 2.6 and 0.78 event weights rather than probabilities and remove unsupported fixed CCTV chance; qualify theft's 8%/2% as base/CCTV-only factors subject to Bravy and bad-luck multipliers; change new profile count to 10.
- [ ] Run `node --test tests/build68-accuracy.test.mjs` and confirm it passes.

### Task 2: Improve table readability and dark muted contrast

**Files:**
- Modify: `assets/css/style.css:1–4, 211–218`
- Test: `tests/build68-accuracy.test.mjs`

- [ ] Add assertions that mobile guide tables use at least 12px text and have a localized overflow treatment, and that dark `--muted2` reaches 4.5:1 against `--panel`.
- [ ] Run focused tests and confirm failure before CSS changes.
- [ ] Adjust mobile dense table sizing/overflow without changing desktop styling; select a slightly lighter `--muted2` value meeting 4.5:1 against `#211810`.
- [ ] Run focused tests and confirm pass.

### Task 3: Lock operational schedule facts and full regression

**Files:**
- Test: `tests/build68-accuracy.test.mjs`
- Read-only reference: build 68 `scripts/game_state.gd`, `data/hasil_alam.json`

- [ ] Add assertions for the guide operational table values verified against build 68: Friday warung holiday, Angkringan Friday closure, Toserba hours, and fishing hours.
- [ ] Confirm each asserted value against build 68 source, then run focused test.
- [ ] Run `node --test tests/`; expected: all tests pass.
- [ ] Inspect `git diff --check` and final diff; ensure no unrelated files, edits, or deployment.
