# How a case study tells its story

The rules every case study in `content/work/` follows, new or rewritten. Read this before writing or editing one, whether you are Shareef, Claude, Cursor or anyone else.

The Property Finder study (`property-finder.mdx`) is the reference. When this guide and that study disagree, fix whichever one is wrong.

---

## The short format (Shareef, 23 Dec 2026). This wins over anything longer below

The public studies (Cargoz, Gymnago, Freelax, Property Finder, Mizan) are written for someone who scans for 60 seconds. Same order on every page:

1. At a glance: three rows, one or two short lines each.
2. The film, then the result cards if there are real numbers. Outside At a glance, each result appears once, in the cards.
3. The hook: one heading, one bold line, a few short sentences.
4. Numbered chapters. The heading says the outcome. One bold line, one visual if there is one, at most three or four short sentences.
5. "What this is, and what it isn't", in a few lines.
6. At most one fold, at the very end, with a specific label. Nothing essential goes in it. No folds inside chapters.

Impact beats word count. Never trim a result, a decision with its reason, a disagreement, an honest failure or what he did alone. Cut repeats, background, feature lists and transition sentences. As a guide: Cargoz under 1,000 visible words, the others under 750. The honesty rules and the banned list below still apply in full.

---

## The framework (31 Dec 2026)

What the story has to answer, based on Nielsen Norman Group and other case study guidance. The short format above decides the order and the length. This decides what goes in.

| Part | The question it answers | Where it goes |
|---|---|---|
| Result and status | What changed, and is it live, stopped or a concept? | At a glance, result cards |
| Problem | Who was stuck, and at what moment? | The hook |
| Context | My role, the team, the limits | At a glance, "What this is" |
| Three or four decisions | What was the problem, what else did we consider, why this one, how was it checked? | Numbered chapters |
| The wrong turn | What did I try or suggest that didn't work out? | Inside the chapter it belongs to |
| Proof | Where does each number come from? | Next to the number |
| What I'd do differently | One specific thing. For a concept, "What I'd test first" | Its own short section before "What this is" |
| Limits | What wasn't tested, measured or built by me? | "What this is, and what it isn't" |

- Every study shows at least one option that was turned down, and who turned it down, if that really happened.
- Say how a decision was checked: a test, a visit, a report from a team. If it wasn't checked, say so or leave it out.
- The lesson must be Shareef's own. If there isn't one yet, ask. Don't write one for them.
- Credit is exact: "I" for what Shareef did, "we" for shared work, and the other people named by role.

---

## Who reads it, and what they need

Two people read every study.

1. **The skimmer.** A recruiter or hiring manager with 30 seconds. They need to know what the problem was, what you did and whether it's real, before they decide to keep going.
2. **The reader.** A designer or design lead who stayed. They want to watch you think: what you saw, where you were wrong, what you traded away.

The top of the page serves the skimmer. Everything after it has to make the reader want the next paragraph.

---

## The one rule: a story, not a report

A report puts the conclusions first, lists features, then justifies them. The reader knows how it ends by the second screen, so they stop.

A story starts with a person who has a problem, shows what it costs, and lets the reader follow you to each decision. Every decision closes one gap and shows the next.

| A report says | A story says |
|---|---|
| "Three decisions" as the first heading | "The home was already gone" |
| "A seeker can't filter for Verified. I added filters for Verified, SuperAgent and confirmed this week, plus a sort…" in one block | Four short paragraphs: the gap, the fix, what the card shows, what Spotlight does |
| "Why it matters: fewer wasted enquiries…" | "But a confirmed date is only as honest as the agent who confirms it, and agents still had no reason to." |
| Disclaimers stacked at the top | The status said once at the top and once at the end |

---

## The arc

This is the default shape. Keep the order of the ideas, but name and size each part for the problem in front of you. Leave out a part rather than fake it.

1. **At a glance** (`<Summary>`). Three rows: the problem, what I did, the result. "Result" says the status first (shipped, beta, concept, stopped, tested or not), then the real impact if there is one (a number, or what changed). Never a made-up number: a concept says it has no data. This is the only part written for the skimmer alone.
2. **The cold open.** Its heading is the story's hook. One person, one moment, the thing going wrong. Concrete: the screen, the number, the step where it breaks. Say which parts you observed and which you imagined.
3. **The stakes.** Why it matters to both sides of the marketplace and to the business. Short lines, one cost each.
4. **The evidence.** What you saw, heard or measured. Real quotes, real numbers, the audit table. Don't repeat what the cold open already showed.
5. **The turn.** The one question the work answers, as a pull quote. It's the line a reader remembers.
6. **The decisions, as chapters.** Each chapter is a numbered `##` heading that says what you did, in plain words. Inside it:
   - the gap, in one or two sentences
   - what you did, one idea per paragraph
   - the screenshot, placed where the text describes it
   - why it should work
   - one closing line that names the gap the next chapter closes
7. **The wrong turn, when there was one.** "My first idea was X. When I walked through it, Y broke." This is the most human part of a study. Write it only from what really happened.
8. **Try it.** The prototype embed, with one line on where to start.
9. **Who pays.** Every trade-off as a cost on a named party: agents, the commercial team, localisation, the seeker.
10. **Results, or how I'd judge it.** Real numbers if shipped. If not, the metrics you'd watch, first one first.
11. **What this is, and what it isn't.** Scope, limits, what hasn't been tested. End here, on a concrete fact.

Optional, when they're real: stakeholder pushback ("Engineering worried about X, Sales about Y, and I pushed for Z"), team credits, and a takeaway that names something specific you'd do differently.

---

## Don't stamp the shell

The studies must not all look the same. An earlier clean-up broke a shared shell on purpose, and it stays broken.

- **Vary the cold open.** Pick the one that fits: a numbered storyboard (`<Storyboard>`), a quote from a real user, a single number, a screenshot of the broken thing, or a short scene. Two studies next to each other on the work index never open the same way.
- **Name sections in the problem's words.** "The home was already gone", not "Problem". "Who pays for each decision", not "Trade-offs".
- **Size chapters to the decision.** A small decision gets three paragraphs. Don't pad it to match the others.

---

## Sentences

- **One idea per paragraph.** One to three sentences. A wall of five sentences is a spec, so split it.
- **Concrete over general.** "122,082 results", "14 days", "eight sample listings". Never "many", "significant" or "various".
- **Vary the rhythm.** A short line after a long one lands. Three equal sentences in a row read as generated.
- **First person, active voice.** "I designed a weekly queue", not "A weekly queue was designed".
- **Read it aloud.** If you wouldn't say it to a designer across a table, rewrite it.
- **Hooks, sparingly.** At most one closing hook per chapter. Not after every paragraph, and never a cliffhanger the next section doesn't pay off.
- **Pull quotes: one or two per study.** Your sharpest line, or a real user's words with their attribution.

---

## Visual rhythm

- Break the text with something other than a paragraph about every 150 to 200 words: a screenshot, storyboard, table, list, pull quote, callout or the prototype.
- Don't stack two blocks of the same kind back to back, apart from screenshots within one chapter.
- A caption tells the reader what to notice, not what the image is. "Listed and last confirmed side by side", not "Listing page".

---

## Honesty (non-negotiable)

- **Never invent** research, users, interviews, quotes, numbers, wrong turns, stakeholders or outcomes. If it didn't happen, leave the part out.
- **Concepts say so twice:** once in At a glance, once in the closing section. Not three times in a row at the top. The header's Type field also says it.
- **Mark imagined scenes.** A storyboard that mixes what you saw with what you assume says which is which, in one line under it.
- **Hypotheses sound like hypotheses.** "should lift", "I'd judge it by". Never "increased" for something that didn't ship.
- **Audits are undated** and carry "It may have changed since."
- **Unsolicited work names the company** only so readers can check the observations, and uses a neutral name and palette in the concept.

---

## Banned: the AI tells

These came out in earlier clean-ups. Don't bring them back.

- Em dashes in copy. Use a full stop, a comma or a colon.
- The antithesis pattern: "not just X, it's Y", "isn't about A, it's about B". At most one contrast line in a study, and only when it is the insight.
- "seamless", "genuinely", "hidden in plain sight", "leverage", "delve", "robust", "elevate". "End to end" once at most. "Rather than" rarely.
- The balanced triad everywhere: three adjectives, three clauses, three bullets for every point.
- Essay closers: a final aphorism about design, users or trust. End on a fact.
- A label above the headline, or a coloured last word in a headline.

---

## The work card

The card on the home page and the work index tells a skimmer what the project is and what I did. It lives in `lib/work.ts` (`card.headline`, `card.description`) and, for the other eras, in `era-system/content/site.json` (`projects.<id>.title`, `summary`). Change both together.

- **Headline (the title):** the product, then what I designed, in plain words: "Property Finder: showing which listings are still available", "Mizan: a design system for professional B2B products". A recruiter should know what it is and what I did from the title alone. The hook ("The home was already gone") belongs to the story, as its first section heading, not to the title.
- **Description:** two sentences, about 30 words. The first is the problem as someone lives it. The second is what I made. The badge already says Concept or Live, so don't repeat it.
- **The page title is the same title.** `headline` in `lib/work.ts` is the H1, the share image and the next-story link, and it matches `card.headline`, so the click lands where the card promised. No full stop.

---

## Length

- At a glance plus the cold open: readable in about 60 seconds.
- The story through the last decision: roughly 700 to 1,100 words.
- Depth (trade-offs, metrics, limits) goes after the `---` rule. Readers who got this far want it.
- Set `readTime` on `<Summary>` to the whole page at about 230 words a minute.

---

## Components

| Component | Use it for |
|---|---|
| `<Summary title rows readTime>` | At a glance. Once, at the top. |
| `<Storyboard title steps start>` | A numbered walk through someone's experience, one beat per step, six or fewer. `start` continues a second board ("the same day, after"). |
| `<Shot src alt caption>` | One screenshot, wide, click to zoom. |
| `> one paragraph` | Pull quote (lime rule). Add a second paragraph and it becomes a said quote with an attribution line. |
| `<Callout label tone>` | `note` for a tension or aside, `flag` for a disclosure. Two per study at most. |
| `<BeforeAfter>`, `<Flow>` | Before and after comparisons; a row of phone screens. |
| Markdown table | Evidence with several columns, like an audit of what each screen showed. |
| Prototype embeds | The live prototype, under a "Try it" heading. |

---

## Other eras

The 1995 era (this Next.js app) is the source. The 1986, 2002, 2014 and Now eras read `era-system/content/studies/<id>.json`, extracted from the rendered 1995 page by `era-system/scripts/sync-studies.py` (with `scripts/lib/extract-study.js`). Never hand-edit those files. After rewriting a study, with the dev server running:

```bash
cd era-system && python3 scripts/sync-studies.py http://localhost:3000
```

```bash
node scripts/build-eras.mjs && node scripts/check-content.mjs
```

The sync needs Playwright (`pip install playwright && playwright install chromium`). The check must end with "Every era renders all shared content". If it crashes on a study that no longer exists, delete that study's old pages from the git-ignored `design-reference/eras/`.

`<Storyboard>` renders as a card with a `<dl>`, the same markup as `<Summary>`, so the extractor reads it as a summary-style block with numbered rows.

---

## Before you publish

- [ ] Could a recruiter tell the problem, what I did and the status from At a glance alone?
- [ ] Does the page open on a person and a moment, not a heading like "Three decisions"?
- [ ] Is the cold open different from the studies either side of it on the work index?
- [ ] Is every paragraph one idea, three sentences or fewer?
- [ ] Does each chapter end by naming the next gap, at most once?
- [ ] Is every fact, number, quote and wrong turn real?
- [ ] Does it show an option that was turned down, how a decision was checked and one real lesson, or were they left out because there isn't a true one?
- [ ] Does the credit say exactly who did what?
- [ ] Is the concept status said once at the top and once at the end, no more?
- [ ] No em dashes, antithesis lines or essay closers?
- [ ] Something visual every 150 to 200 words, with captions that say what to notice?
- [ ] Does the page end on a concrete fact?
- [ ] Other eras re-synced, or the gap noted in the PR?
