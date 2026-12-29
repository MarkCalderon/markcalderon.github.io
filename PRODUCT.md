# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- **Hiring managers and recruiters** filling senior frontend roles. They scan fast, usually from a CV or LinkedIn link, to judge seniority, track record, and fit.
- **Businesses wanting a site or web app built.** They look for proof of shipped work in a similar domain, then decide whether to make contact.

Business owners come first (since Dec 2026): case studies show their problem, then what changed, in plain words. The site carries no job history; recruiters get it from LinkedIn and `public/llms.txt`.

## Product Purpose
Personal portfolio for Mark Calderon, Senior Frontend Developer. It turns a visit into one of three outcomes, all of which count as success:
1. A recruiter or hiring manager reaches out about a role.
2. A business sends a freelance inquiry.
3. The site works as a credibility link attached to CVs, LinkedIn, and proposals.

## Positioning
- **Range:** 80+ WordPress custom themes and landing pages, plus enterprise web apps (bond lease management, logistics, document review, content delivery).
- **Cross-market delivery:** shipped for clients in the Philippines, Japan, Australia, and the US (New York production company SaaS); worked with Commude Japan teams; taught ICT in Brunei.
- **Teacher turned lead:** four years teaching, then team lead. Strong on mentorship, documentation, and explaining technical work clearly.
- **UI/UX plus architecture:** owns both interface quality and frontend architecture, including legacy-to-modern stack migration.

## Operating Context
Visitors arrive from a link (CV, LinkedIn, proposal, email signature), often on mobile, and leave after a short scan unless something holds them. Contact happens by a short form, email, or LinkedIn. The form posts to a Google Apps Script on Mark's account (`scripts/contact-form.gs`); there is no other backend.

## Capabilities and Constraints
- Static single-page site on GitHub Pages (`markcalderon.github.io`), deployed via GitHub Actions.
- React 19, TanStack Router, Tailwind v4, shadcn/ui components in `src/components/ui/`.
- Routes: `/` (portfolio). `/blog` exists but is unlinked and has no content yet.
- Availability: **open to both freelance and full-time roles**, while currently Senior Developer at Saphyroo (full-time, since Feb 2026).
- Home is a scroll world: CSS 3D camera flight through 7 scenes (intro, 3 case studies, more client work, shipped figures with the tech stack, contact) with condensed copy and an opt-in autoplay. No video generation, no tokens. Reduced motion gets the stacked page.

## Discoverability
- `index.html` carries the SEO layer: title, Open Graph image (`public/og.jpg`), JSON-LD Person (name variants Mark Angeo G. Calderon / Mark Angeo Calderon, sameAs GitHub + LinkedIn, worksFor Saphyroo), and a hidden crawlable summary inside `#root` for bots that do not run JavaScript.
- `public/llms.txt`, `robots.txt` (AI crawlers allowed) and `sitemap.xml` sit beside it.
- These duplicate site facts. Any content change (years, roles, projects, links) updates them too.

## Brand Commitments
- Name: Mark Calderon. Site title: "DEV. CALDERON".
- Contact: markcev0@gmail.com, linkedin.com/in/markcalderon, github.com/MarkCalderon.
- Languages: English, Tagalog, Malay.

## Evidence on Hand
- Five shipped projects with live URLs and screenshots in `src/assets/projects/`: Philippine Adventure Holidays, Barambah Organics, Pryce Gardens, University of Creativity, Ogawa Group.
- Case study facts confirmed by Mark (Dec 2026):
  - Barambah Organics: moved from paper or in-store orders to an online customer portal.
  - Pryce Gardens: moved from paper or in-house orders to online orders.
  - University of Creativity: moved from a printed newsletter to a custom content delivery platform. No WordPress site before it.
  - Philippine Adventure Holidays: maintenance and refresh of a basic landing site, including online booking.
  - Ogawa Group: no before-state on record, so it stays a link.
- Stated figures: 7+ years experience, 80+ WordPress projects, 70+ CMS and landing pages at Commude.
- Awards: Department MVP (Q2 2025) and Dottyzens of the Month (June 2022) at We Are Dotty!; MVP awardee (Jan-Apr 2021) at Commude; Best Class Teacher of the Month (March 2019); student advisor wins (Tech Kids Third Place 2019, BICTA Young Developers Award 2016).
- **Absent, do not fabricate:** client testimonials, logos used with permission, performance or business metrics per project, pricing or rates.

## Product Principles
1. Proof before claims. Shipped work and real track record carry the page; adjectives do not.
2. Business owners first. A client should see their own problem and how to make contact within seconds; recruiters are one LinkedIn link away.
3. One contact action. A short form (name, email, message) that lands in Mark's inbox, with the email address always visible as backup. No booking flow and no response-time promise.
4. Every number and award comes from the record above. New claims need Mark's confirmation.
