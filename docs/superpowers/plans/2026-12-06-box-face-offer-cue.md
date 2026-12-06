# Box Face Offer Cue Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Show the offer instruction as lettering on the closed box, then fade it out with the cover.

**Architecture:** Replace the cropped prompt image with responsive text and CSS chevrons in the existing Motion layer. Reuse the closed scene's `closedOpacity` value so the cue and cover fade together.

**Tech Stack:** React, Framer Motion, CSS.

**Spec:** [2026-12-06-box-face-offer-cue-design.md](../specs/2026-12-06-box-face-offer-cue-design.md)

## Global Constraints

- No new dependencies.
- Preserve the existing scroll-driven ticket and offer reveal.
- Hide the cue when reduced motion removes the closed-box scene.

## Review Focus

- Closed-box state: show the cue with the cover.
- Opening state: fade the cue with the cover.
- Reduced-motion state: hide the cue when the box scene is absent.
- Mobile layout: keep the cue on the box without covering hero copy or buttons.

---

### Task 1: Replace the offer prompt

**Files:**
- Modify: `src/pages/Home.tsx`
- Modify: `src/christmas-home.css`
- Delete: `public/christmas/scroll-reveal-art.png`

**Interfaces:**
- Consume `closedOpacity: MotionValue<number>` from the existing hero scroll timeline.
- Keep the ticket opacity, scratch mask, and offer copy behavior unchanged.

- [x] Replace the prompt image with accessible “Scroll to / Reveal offer” text and decorative downward chevrons. Set its opacity to `reducedMotion ? 0 : closedOpacity`.
- [x] Style the text as gold lettering directly on the box, with responsive placement and no banner panel; remove obsolete prompt styles.
- [x] Verify the cue is visible while the box is closed, fades when the cover opens, stays hidden in reduced-motion mode, and does not overlap mobile controls. Run `npm run build` and `git diff --check`.
