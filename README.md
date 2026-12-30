# Unslop — human-grade UI components for the AI era

<!-- demo.gif coming soon -->

[![License: MIT](https://img.shields.io/badge/License-MIT-amber.svg)](LICENSE)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![Components](https://img.shields.io/badge/components-45%20%C3%97%202-blue.svg)](#component-catalog)

AI tools build websites fast. They also build websites that all look the same: the purple gradient, the centered pill-badge hero, the glassmorphism cards, the "revolutionize your workflow" copy. You can spot one in two seconds.

**Unslop is a shelf of website components with a point of view.** Every component looks like a human designer stayed up late on purpose — editorial typography, restrained confident color, asymmetric layouts, copy that sounds like a person. Build with AI, ship without the tell.

Each component ships in **two dialects**:

| Stack | Location | Install |
|---|---|---|
| React + Tailwind (shadcn-compatible) | `components/react/<name>/` | `npx shadcn@latest add https://raw.githubusercontent.com/stbattula-research/unslop/main/r/<name>.json` |
| Framework-free HTML/CSS | `components/html/<name>/` | Copy `components/html/<name>/<name>.html` + `<name>.css`, or open the `.html` file directly — no build step |

Point your AI coding agent at [`SKILL.md`](SKILL.md) and it can discover, fetch, and install components on its own.

## Unslop Router — describe what you need, get the component installed

Don't browse the catalog. Tell the router what you're building in plain words — it finds the best-matching component and installs it for you.

### Setup

You need **Python 3** (nothing else — no packages to install) and a clone of this repo:

```bash
git clone https://github.com/stbattula-research/unslop.git
cd unslop
chmod +x unslop   # one time: makes the script executable
```

### Find a component

```bash
./unslop find "pricing section for a coffee brand"
```

The router scores your description against every component and prints the top matches with install commands for both stacks:

```
1. Menu Pricing  (pricing)
   Pricing laid out like a bistro menu: serif prices, dotted leaders...
   react: npx shadcn@latest add https://raw.githubusercontent.com/.../r/pricing.json
   html:  curl -O https://raw.githubusercontent.com/.../components/html/pricing/pricing.html + pricing.css
```

Other useful forms:

```bash
./unslop find "hero for my landing page" --top 2   # show only the top 2 matches
./unslop list                                      # list all 45 components
./unslop skill "critique my design"                # search the skill index
./unslop skill --list                              # list router, design-intel, prompt-shaper
```

Too-vague queries don't get a guess: `find` refuses below its confidence floor and points at the prompt-shaper skill to sharpen the ask first.

### Install a component

Pick a component by its short name (the part in parentheses, e.g. `pricing`, `hero`, `navbar`):

**React + Tailwind project** — prints the shadcn install command; add `--run` to execute it right there:

```bash
./unslop add pricing --stack react          # prints the npx shadcn command
./unslop add pricing --stack react --run     # runs it in your project directory
```

**Plain HTML/CSS** — pass `--dest` to copy the files straight into your project, or leave it out to get the `curl` commands:

```bash
./unslop add hero --stack html --dest ./site   # copies hero.html + hero.css into ./site/
./unslop add hero --stack html                 # prints curl commands instead
```

After copying HTML/CSS files, link the stylesheet in your page:

```html
<link rel="stylesheet" href="hero.css">
```

### For AI coding agents

Point your agent at [`skills/unslop-router/SKILL.md`](skills/unslop-router/SKILL.md). It takes a natural-language request, scores it against the intent tags in `registry.json`, asks you when two components are close, and installs the winner — without restyling it into slop. (The general agent guide is [`SKILL.md`](SKILL.md).)

## The one-roof kit

Unslop is one kit for AI-built websites that don't look AI-built — components, discovery, design judgment, brief-sharpening, motion, and launch checks:

| Piece | What it does | Start here |
|---|---|---|
| **Components** | 45 human-grade components × 2 stacks (React+Tailwind, HTML/CSS) | [catalog](#component-catalog) |
| **Router** | `./unslop find "<need>"` scores intent → component, installs it; also routes to skills; suggests prompt-shaper when a query is too vague | [`skills/unslop-router/SKILL.md`](skills/unslop-router/SKILL.md) |
| **MCP server** | `search_components` / `get_component` / `install_component` / `audit_site` / `shape_prompt` as native tool calls (stdio) — components + pre-launch audit + prompt shaping, same scoring as the router | [`servers/unslop-mcp/`](servers/unslop-mcp/) |
| **Design Intel** | Senior-designer judgment as rules: type scale, spacing rhythm, ink/paper/accent discipline, genre-picked layouts, copy voice + a 15-question self-critique review | [`skills/design-intel/SKILL.md`](skills/design-intel/SKILL.md) |
| **Prompt Shaper** | Vague request in → sharp Unslop-aware build brief out (components matched, DESIGN.md baked in, stop conditions set) | [`skills/prompt-shaper/SKILL.md`](skills/prompt-shaper/SKILL.md) |
| **Motion** | Animation playbook: animate one thing on interaction or nothing — spring configs, easing, duration budgets, the cliché list | [`MOTION.md`](MOTION.md) |
| **Audit** | Pre-launch checks: 22 automated CLI checks + launch/security checklists | [`plugins/prelaunch-audit/`](plugins/prelaunch-audit/) |
| **Community shelf** | Third-party design skills, vendored or linked with attribution: Anthropic's `frontend-design`, `ui-ux-pro-max` (7 skills), `web-design-guidelines`, plus linked `shadcn` and Garry Tan's `gstack`, and Unslop-authored guides to Anime.js, Kokonut UI, and Bklit UI charts | [`skills/community/`](skills/community/) |

Agent entry point: [`SKILL.md`](SKILL.md) — discovery, install, restyle rules, and pointers to every skill above.

## Component catalog

| # | Component | Character | React | HTML |
|---|---|---|---|---|
| 01 | Honest Button | Workwear-inspired: chunky ink border, hard offset shadow, uppercase grotesk label | [`r/button.json`](r/button.json) | [`components/html/button/`](components/html/button/) |
| 02 | Masthead Navbar | Print-editorial masthead: serif wordmark between thin rules, issue-date line | [`r/navbar.json`](r/navbar.json) | [`components/html/navbar/`](components/html/navbar/) |
| 03 | Manifesto Hero | Asymmetric editorial hero: oversized serif display type, left-aligned, warm paper with dotted texture | [`r/hero.json`](r/hero.json) | [`components/html/hero/`](components/html/hero/) |
| 04 | Ledger Features | Features as an archival index: numbered rows, hairline dividers, mono index numbers | [`r/features.json`](r/features.json) | [`components/html/features/`](components/html/features/) |
| 05 | Menu Pricing | Pricing as a bistro menu: serif prices, dotted leaders, one "chef's pick" tier in ink | [`r/pricing.json`](r/pricing.json) | [`components/html/pricing/`](components/html/pricing/) |
| 06 | Margin Notes Testimonials | Testimonials as literary pull-quotes with marginalia-style attribution — no star ratings | [`r/testimonials.json`](r/testimonials.json) | [`components/html/testimonials/`](components/html/testimonials/) |
| 07 | Footnotes FAQ | Accordion styled like scholarly footnotes: numbered, ruled, serif (HTML version needs no JS) | [`r/faq.json`](r/faq.json) | [`components/html/faq/`](components/html/faq/) |
| 08 | Poster CTA | Swiss-poster call to action: flat red, oversized grotesk type, rubber-stamp badge | [`r/cta-banner.json`](r/cta-banner.json) | [`components/html/cta-banner/`](components/html/cta-banner/) |
| 09 | Colophon Footer | Footer set like a book colophon: small caps, credits, set-in-type details | [`r/footer.json`](r/footer.json) | [`components/html/footer/`](components/html/footer/) |
| 10 | Letter Contact Form | A contact form written as a letter: salutation, ruled lines, sign-off submit | [`r/contact-form.json`](r/contact-form.json) | [`components/html/contact-form/`](components/html/contact-form/) |
| 11 | The Logbook | Release notes as a ship's log: dated entries, oversized version numerals, rubber-stamp change tags | [`r/changelog.json`](r/changelog.json) | [`components/html/changelog/`](components/html/changelog/) |
| 12 | The Weigh-In | Us-vs-them comparison table as a boxing fight card: tale-of-the-tape stats, numbered rounds, judge's decision | [`r/vs-table.json`](r/vs-table.json) | [`components/html/vs-table/`](components/html/vs-table/) |
| 13 | The Recipe | How-it-works section as a cookbook recipe card: prep-time meta strip, numbered recipe instructions, chef's note | [`r/recipe.json`](r/recipe.json) | [`components/html/recipe/`](components/html/recipe/) |
| 14 | The Scoreboard | Stats band staged as a stadium scoreboard: warm-black LED board, oversized amber tabular numerals, mono labels, a sports-ticker strip of small print | [`r/stats-band.json`](r/stats-band.json) | [`components/html/stats-band/`](components/html/stats-band/) |
| 15 | The Switchboard | Command palette as an old telephone exchange: call numbers, dotted switchboard rules, operator microcopy, fuzzy filtering, full keyboard nav | [`r/command-palette.json`](r/command-palette.json) | [`components/html/command-palette/`](components/html/command-palette/) |
| 16 | The Gallery Wall | Logo cloud as a museum gallery wall: each logo framed as an exhibit in its own type treatment, with a wall plaque (exhibit number, medium, year) | [`r/logo-cloud.json`](r/logo-cloud.json) | [`components/html/logo-cloud/`](components/html/logo-cloud/) |
| 17 | The Ticket Window | Waitlist signup as a box-office ticket window: the pitch as a 'now showing' poster, the signup as a perforated ticket stub with a big mono ticket number | [`r/waitlist.json`](r/waitlist.json) | [`components/html/waitlist/`](components/html/waitlist/) |
| 18 | The Town Crier | Announcement bar as a town crier's proclamation: one message standing still, a mono HEAR YE call with an edition number, one link, a real dismiss button | [`r/announcement-bar.json`](r/announcement-bar.json) | [`components/html/announcement-bar/`](components/html/announcement-bar/) |
| 19 | The Classifieds | Careers/jobs board as a newspaper's help-wanted classifieds: one ruled ad per role with a mono reference number, department filter tabs, the salary printed in the ad | [`r/jobs-board.json`](r/jobs-board.json) | [`components/html/jobs-board/`](components/html/jobs-board/) |
| 20 | The Dead Letter Office | A 404 page as undeliverable mail: the attempted address struck through on a returned envelope, a rotated RETURN TO SENDER stamp, three possible causes stated as possibilities, and a real way home | [`r/error-page.json`](r/error-page.json) | [`components/html/error-page/`](components/html/error-page/) |
| 21 | The Telegram | Newsletter signup as a telegram / wire dispatch: the pitch is recent issues with dates (the archive, not a promise), the signup is a TO / FROM / MESSAGE wire form with STOP separators, and the unsubscribe is printed on the form itself — no subscriber count, no fake urgency | [`r/newsletter.json`](r/newsletter.json) | [`components/html/newsletter/`](components/html/newsletter/) |
| 22 | The Cloakroom | Cookie consent as a cloakroom ticket: your data is your coat — three choices in exactly equal weight (accept all, necessary only, customize), nothing pre-ticked, and the choice files down to a ticket stub with a way back — no dark patterns, no “by scrolling you agree” | [`r/cookie-consent.json`](r/cookie-consent.json) | [`components/html/cookie-consent/`](components/html/cookie-consent/) |
| 23 | The Pre-Flight Checklist | Onboarding checklist as a pilot's pre-flight checklist: a flight-plan header (flight, destination, estimated time), five checks with honest progress, required and optional steps kept apart, and a CLEARED FOR TAKEOFF stamp that appears only when the required checks are actually done — no confetti, no fake 100% pre-checked state | [`r/onboarding-checklist.json`](r/onboarding-checklist.json) | [`components/html/onboarding-checklist/`](components/html/onboarding-checklist/) |
| 24 | The Departures Board | Product roadmap as a railway departures board: each feature is a departure, the time column is a horizon (Now / Next / Later — never a date), statuses read BOARDING / ON TIME / DELAYED / NO DATE PROMISED, delays name their reason, and shipped work leaves the board for a Recently departed strip with real ship dates | [`r/roadmap.json`](r/roadmap.json) | [`components/html/roadmap/`](components/html/roadmap/) |
| 25 | The Playbill | Team section as a theatre playbill: the team is the cast, in order of appearance, with typographic monogram portraits instead of stock photographs, roles in mono caps, the year each person joined, and one line each in their own words; open roles are printed as parts still to cast, never as people who do not exist | [`r/team.json`](r/team.json) | [`components/html/team/`](components/html/team/) |
| 26 | The Weather Report | Status page as a weather forecast: every service is a region with a forecast — Sunny, Cloudy, Overcast, Storm — a 90-day bar strip and uptime printed to two decimals and never rounded up to 100%; the incident log is plain-language updates, appended never edited, and planned work is printed as the forecast for tomorrow | [`r/status-page.json`](r/status-page.json) | [`components/html/status-page/`](components/html/status-page/) |
| 27 | The Card Catalog | Blog index as a library card catalog: every article is a catalog card with a call number, author, date, and an honest reading time, filed under topic drawers — no thumbnails pretending to be the article, no unverifiable trending counts, and the count line says exactly how many cards are in the drawer you opened | [`r/blog-index.json`](r/blog-index.json) | [`components/html/blog-index/`](components/html/blog-index/) |
| 28 | The Check | Invoice/receipt as a restaurant check: every charge is a line on the check with a plain-English reason, credits are their own lines never silently netted, tax is its own line with its rate, and the total is the sum of the lines above it — no unexplained fees, no 'miscellaneous' | [`r/invoice.json`](r/invoice.json) | [`components/html/invoice/`](components/html/invoice/) |
| 29 | The Guest Book | Sign-up / sign-in form as a hotel guest register: the pitch as the innkeeper's welcome, the form as a ruled ledger book with three fields, a mono room number, a show-password toggle, a returning-guest switch, and a CHECKED IN stamp — no phone number harvested, no pre-ticked boxes, no social sign-in | [`r/signup.json`](r/signup.json) | [`components/html/signup/`](components/html/signup/) |
| 30 | The Till | Checkout form as a shop till: the order summary is the till tape — every line item, shipping, and tax with the total computed from the visible lines, never changed at the last step — and the payment form is one page in three numbered steps with guest checkout by default, no pre-ticked extras, and a PAID stamp on submit | [`r/checkout.json`](r/checkout.json) | [`components/html/checkout/`](components/html/checkout/) |
| 31 | The Field Manual | Documentation page as a printed field manual: numbered chapters with honest reading times, a contents page that marks where you are and prints DRAFT on sections not yet written, copyable code blocks, field notes in the margin, and a real next step instead of a dead end | [`r/docs-page.json`](r/docs-page.json) | [`components/html/docs-page/`](components/html/docs-page/) |
| 32 | The Waybill | Order tracking page as a freight waybill: the parcel's journey is a manifest of carrier scans with the last confirmed scan marked HERE, the delivery date printed as the carrier's estimate, and the quiet stretch between scans named honestly — no fake live pin, no invented location, future legs printed as not yet scanned | [`r/order-tracking.json`](r/order-tracking.json) | [`components/html/order-tracking/`](components/html/order-tracking/) |
| 33 | The Contact Sheet | Photo gallery as a film contact sheet: every frame numbered, dated, and captioned in plain text below the image with its exposure written under it, the whole frame shown uncropped, and a real keyboard-accessible lightbox dialog — no auto-playing slideshow, no view counts, no words printed on the photograph | [`r/gallery.json`](r/gallery.json) | [`components/html/gallery/`](components/html/gallery/) |
| 34 | The Appointment Book | Appointment booking as a desk diary: the book opens on the first day with a free slot, the first open slot already pencilled in, taken times printed struck through instead of hidden, details last in three fields with no account, and the confirmation is the entry itself written into the book with a BOOKED stamp | [`r/booking.json`](r/booking.json) | [`components/html/booking/`](components/html/booking/) |
| 35 | The Card Catalog | Search results as a library card catalog: every result is a card with a call number, the drawer it was filed under, and the subject headings it answers to; the count line prints the real number of cards pulled for the actual query, drawer tabs filter by section, and a query with no matches says so plainly and prints the query back | [`r/search-results.json`](r/search-results.json) | [`components/html/search-results/`](components/html/search-results/) |
| 36 | The Case File | Case study page as a detective's case file: the verdict comes first — three numbers, each with its measurement window and its source — then the story filed as three exhibits (situation, intervention, result), a before-and-after evidence table, a sworn statement in the client's own words, and a line saying what the file does not prove | [`r/case-study.json`](r/case-study.json) | [`components/html/case-study/`](components/html/case-study/) |
| 37 | The Invitation | Event page as a printed invitation: the date, time zone, place, and price are engraved up top, the program is the order of service with real times, and the RSVP is a reply card with a real reply-by date — no countdown timer, no fake seats-left counter | [`r/event-page.json`](r/event-page.json) | [`components/html/event-page/`](components/html/event-page/) |
| 38 | The Fuse Box | Settings page as a labelled fuse box: every switch a numbered circuit with its consequence in plain words, grouped by who it affects, locked switches say who locked them, and the destructive action is the main breaker — apart, named, armed by typing the workspace name | [`r/settings.json`](r/settings.json) | [`components/html/settings/`](components/html/settings/) |
| 39 | The Pigeonholes | Notifications inbox as a mailroom wall of pigeonholes: every notification a letter in a numbered slot naming what happened and to what, unread as a NEW stamp plus a heavier title, opening the wall marks nothing read, and 'all caught up' is not the same state as 'nothing here yet' | [`r/notifications.json`](r/notifications.json) | [`components/html/notifications/`](components/html/notifications/) |
| 40 | The Parcel Counter | File upload as a post-office parcel counter: the rules — accepted types, size limit, parcel count — are printed before you queue, every file is weighed in the open and stamped accepted or refused with the reason written next to it, one refusal never blocks the batch, and nothing is handed over until you press the button | [`r/file-upload.json`](r/file-upload.json) | [`components/html/file-upload/`](components/html/file-upload/) |
| 41 | The Rent Book | Billing / subscription page as a landlord's rent book: the current plan, the next charge amount and date with the card it will hit, usage against limits with overage prices, and past payments stamped paid, failed, or refunded — change-plan and cancel side by side at exactly the same weight, and cancelling asks one plain question with the consequences printed before the button | [`r/billing.json`](r/billing.json) | [`components/html/billing/`](components/html/billing/) |
| 42 | The Letter of Introduction | Referral program page as a letter of introduction: what the friend gets and what you get printed side by side at the same weight, the qualifying step named in plain words, an editable note in the sender's own voice with a copyable link and code, an introductions ledger with per-friend status, and the limits — cap, expiry, self-referrals excluded — in the same size type as the promise. | [`r/referral.json`](r/referral.json) | [`components/html/referral/`](components/html/referral/) |
| 43 | The Manifest | Data table as a shipping manifest: every row carries a reference number, the count at the top is the real number of rows shown and names the filter hiding the rest, column heads sort on click, ticking rows shows what they add up to, footer totals are computed from the visible rows only, and the CSV export exports exactly those visible rows — never a larger hidden set. | [`r/data-table.json`](r/data-table.json) | [`components/html/data-table/`](components/html/data-table/) |
| 44 | The Empty Shelf | Empty state as a library shelf: it names which kind of empty it is — first use, no results, all cleared, or blocked — because each needs different words, shows dashed ghost spines labeled as a sample of what belongs there (never passed off as your data), and offers one primary action plus one quiet way out. | [`r/empty-state.json`](r/empty-state.json) | [`components/html/empty-state/`](components/html/empty-state/) |
| 45 | Letters to the Editor | Comment section as a newspaper letters page: the count at the top is computed from the letters shown and names how many are held or removed, a removed letter stays as a placeholder with its reason so replies still read, the author's own replies are marked, and a new letter is stamped held for review instead of vanishing. | [`r/comments.json`](r/comments.json) | [`components/html/comments/`](components/html/comments/) |

Preview every HTML component with no build step: open [`components/html/index.html`](components/html/index.html) in a browser.

## Plugins — pre-launch audit

Components get you a site that doesn't *look* AI-made. The audit plugin makes sure it isn't *shipped* half-ready: missing meta descriptions, no favicon, broken links, `console.log` left in, an API key committed next to the hero image.

```bash
# audit a local build, or a deployed site
./plugins/prelaunch-audit/audit ./dist
./plugins/prelaunch-audit/audit https://example.com
```

22 checks, zero dependencies (Python 3 stdlib only), exits 1 on failure so it works as a CI gate. Ships with an [agent skill](plugins/prelaunch-audit/SKILL.md) — the agent runs the CLI, walks the [launch checklist](plugins/prelaunch-audit/checklists/core.md) and [security checklist](plugins/prelaunch-audit/checklists/security.md), fixes what it finds, and flags what needs a human. Details in [`plugins/prelaunch-audit/README.md`](plugins/prelaunch-audit/README.md).

## Install — React + Tailwind

Each component is a [shadcn registry](https://ui.shadcn.com/docs/registry) item:

```bash
npx shadcn@latest add https://raw.githubusercontent.com/stbattula-research/unslop/main/r/button.json
```

Browse all items in [`registry.json`](registry.json). Components use Tailwind utilities and system font stacks only — no extra dependencies, no config changes. A tiny `cn()` helper lives at `components/react/lib/utils.ts` (dependency-free).

> Fonts: React components use Tailwind's `font-serif` / `font-sans` / `font-mono` (system stacks). For the full editorial look, add [Fraunces](https://fonts.google.com/specimen/Fraunces) as your serif in `tailwind.config` — optional.

## Install — HTML/CSS

```bash
# grab one component (needs nothing but a browser)
curl -O https://raw.githubusercontent.com/stbattula-research/unslop/main/components/html/hero/hero.html
curl -O https://raw.githubusercontent.com/stbattula-research/unslop/main/components/html/hero/hero.css
```

Or clone the repo and open any `components/html/<name>/<name>.html` directly. Google Fonts (Fraunces) loads via `<link>`; everything else is local.

## Design principles

Unslop components follow the anti-slop rules in [`DESIGN.md`](DESIGN.md) — the numbered "tells" of AI-generated websites and what each component does instead. The one hard rule for contributors: **restyle toward a stronger point of view, never toward the defaults.**

## Contributing

Both stacks are required for every new component, and every component must clear the design bar. See [`CONTRIBUTING.md`](CONTRIBUTING.md).

## License

[MIT](LICENSE) © 2026 Sai Teja Battula
