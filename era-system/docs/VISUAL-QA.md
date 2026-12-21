# Visual QA checklist

Shareef's review standard, written down so every era is held to it. Run it on
every era (1986 · 1995 · 2002 · 2014 · Now), on Home, Work, About and one case
study, at 1440 (desktop), 768 (tablet) and 375 (phone).

A check passes only if it passes in every era, page and width.

## 1. Pink lines: alignment
- [ ] **One left edge per page.** Title, intro, body, boxes and captions start on the same line
- [ ] **One inset per kind of box.** Every box puts its text the same distance in (each era has its own number: Now 28, 1986 24, 2002 18, 2014 24, 1995 16 for cards / 24 for ruled blocks)
- [ ] **No near-misses.** No two left edges 1–6px apart (`__audit` in the browser reports them)
- [ ] **Hanging ornaments.** Bullets, ▶ cursors and quote marks sit in the margin, not in front of the text

## 2. Reading width
- [ ] **One reading width per era.** Intro and body end at the same right edge
- [ ] **60–75 characters a line** for body text; intros may be shorter, never longer
- [ ] **Only the title breaks the width**, because it is set much larger and balanced
- [ ] **No lone last word** on intros (`text-wrap: pretty`)

## 3. Squint test: hierarchy
Blur the page (`filter: blur(6px)`) and screenshot it.
- [ ] **One first thing.** In the hero, the headline is the clear first read; the portrait or game is second
- [ ] **Three levels at most** above the fold: headline → intro → actions
- [ ] **The primary action is the strongest shape** after the headline, and stronger than the secondary one
- [ ] **Sections read as blocks.** Gaps between sections are clearly bigger than gaps inside them

## 4. Grayscale test: value
Remove colour (`filter: grayscale(1)`).
- [ ] Hierarchy still holds without colour: headings darkest and largest, meta lightest
- [ ] Links and buttons still look clickable without their hue

## 5. First-glance test (5 seconds)
Look at the first screen for five seconds, then look away.
- [ ] You can say who this is, what he does, and where to click next

## 6. Scan path
- [ ] **The eye moves in one direction.** A Z path in the hero, an F path down lists and articles
- [ ] **Scannable lists.** Dates, labels and titles sit in a column you can run your eye down
- [ ] **Card rhythm.** Every card has the same anatomy in the same order: label, title, summary, link at the bottom

## 7. Spacing rhythm
- [ ] Section gaps are equal down a page (measure after reveal animations finish)
- [ ] Gaps follow the era's scale; no stray 13px or 27px

## 8. Type
- [ ] At most 4 text sizes on a page besides the headline
- [ ] Labels are at least 11px

## 9. Touch and floating UI
- [ ] Every link and button is at least 44px tall on touch screens
- [ ] Floating controls (year switcher, Résumé, guides) never sit on text while you read

## 10. Fonts and motion
- [ ] Every era font actually loads (`document.fonts`)
- [ ] Motion never blocks reading (CLAUDE.md rule 7)
