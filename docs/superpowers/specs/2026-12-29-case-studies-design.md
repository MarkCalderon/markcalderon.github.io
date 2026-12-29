# Case studies design

Status: approved and built

## Intent
Turn the Work section into client stories so business owners recognise their own problem and email Mark. Owners are the reader, not engineers.

## Approaches
- A. All five projects as stories in the scroll. Smallest change, weaker pitch.
- B. A plus a page per project. Too thin without results or testimonials.
- **C. Top three as case studies, other two as small links. Picked by Mark.** Sharper pitch; travel and Japanese corporate work get less space.

## Design
Scroll order: Intro, Barambah, Pryce Gardens, University of Creativity, "More client work", then the rest unchanged. Still 12 scenes.

Each case study: client and industry, headline, Before, Now, "Visit site", "Start a similar project" (email with the subject prefilled).

| Client | Headline | Before | Now |
|---|---|---|---|
| Barambah Organics, organic dairy, Australia | From paper orders to an online customer portal | Orders were taken on paper or in store. | Customers log in, order, and manage their accounts online. |
| Pryce Gardens, memorial parks, Philippines | Burial lots, reserved online | Orders were handled on paper or in house. | Families browse lots, reserve, and send inquiries online. |
| University of Creativity, creative institution, Japan | A platform built around how they publish | The site ran on WordPress and needed an upgrade. | Seminars, research, and events run on one custom platform. |

"More client work", one scene, two links:
- Philippine Adventure Holidays: a travel agency's basic landing site, refreshed with online booking.
- Ogawa Group: corporate site for a Japanese property services group.

Labels: "Work" becomes "Case studies"; "View projects" becomes "See case studies".

## Files
- `projectData.ts`: split into `caseStudies` and `moreWork`.
- `scenes.ts`, `ScrollWorld.tsx`: case study scenes and the "More client work" scene.
- `Projects.tsx`, `Intro.tsx`: same content for the reduced-motion page.
- `index.html`, `public/llms.txt`: matching facts.
- `PRODUCT.md`, `DESIGN.md`: matching docs where they describe this section.

## Constraints
- No invented metrics, results, or testimonials.
- Online booking on Philippine Adventure Holidays is Mark's work (confirmed 2026-12-29).
- Existing components, tokens, and camera motion. No new dependencies.
- Copy fits at 375px without covering the screenshot. Light and dark both checked.

## Non-goals
Intro headline, Experience, Stack, per-project pages, contact form.

## Left to the builder
Exact spacing, type sizes, and placement of the two screenshots in "More client work".
