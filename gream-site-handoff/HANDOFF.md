# GREAM website — design handoff for Claude Code

Implement the GREAM website exactly as designed. The design is final for layout, copy, colour, type and behaviour. Build it inside the existing greamhq.com codebase, in its current framework and conventions.

## What is in this folder

| Folder | What it is | How to use it |
|---|---|---|
| `preview/` | Plain HTML of every page. Open in a browser. | **The visual source of truth.** Match it pixel for pixel at 1440px, 1024px, 768px and 375px wide. |
| `design/` | The original design files (`.dc.html`, from Claude Design). | Reference only. Same content as `preview/`. |
| `content/insights/` | The three launch articles as markdown. | Load these as the Insights content. |
| `design-system/` | GREAM · The Ledger system: `README.md` (rules) and `tokens.json` (colours, type, spacing). | **Mandatory.** Every colour, size, space and radius comes from these tokens. |

## Pages and routes

| Preview file | Route | Purpose |
|---|---|---|
| `Home.html` | `/` | Converts visitors into booked business checks. Its offer cards change as offers are tested. |
| `Company.html` | `/company` | The vision page for partners, investors and serious buyers. |
| `WhatWeDo.html` | `/what-we-do` | Three services, outcome first. |
| `Products.html` | `/products` | PaidUp, Stayline, Nudge, Front Desk (early access) and five solutions. In the nav. |
| `Work.html` | `/work` | Victoria Luxury Hotel case study, Ply Oil Services. |
| `Partners.html` | `/partners` | Partner types and benefits. |
| `Insights.html` | `/insights` | Article list and newsletter. In the nav. |
| `Article-money.html`, `Article-reply.html`, `Article-hand.html` | `/insights/<slug>` | Article page template: a reading column of up to 760px, plus a sticky side column with "In this article" links and a business check call to action. The side column drops below the article on phones. **Articles are content files:** the three in `content/insights/*.md` (front matter: title, category, summary, slug). Adding an article = adding a markdown file. |
| `BusinessCheck.html` | `/business-check` | **Two steps:** Your details (name, work email, company) → Choose a time. Then a confirmation with an optional "Help us prepare" form. This intentionally replaces the design system's four-step flow, to book more calls; update the design system to match. |
| `Offer.html`, `Offer-hours.html`, `Offer-customers.html`, `Offer-numbers.html` | `/offers/get-paid`, `/offers/hours-back`, `/offers/customers-answered`, `/offers/your-numbers` | **Template** for offer landing pages. Build it so a new offer is a content file (headline, notes, problems, rows, proof), not a new page. |

Redirect old URLs (`/about` → `/company`, `/what-we-do/*` → `/what-we-do`, `/work/victoria-luxury-hotel` → `/work`).

## Build rules (from the review)

1. **Tokens, not hex values.** Generate `tokens.css` from `design-system/tokens.json` and use CSS variables everywhere. No hard-coded colours.
2. **Nine type styles only.** Map every font size in the previews onto the design system's nine digital styles. Display headlines use `clamp()` exactly as in the previews.
3. **Shared components, one source each:**
   - `Header`: nav is What we do · Products · Work · Company · Insights, plus the "Book a free business check" button. Under 760px the links move into a "Menu" dropdown.
   - `Footer`
   - `Hero`, editorial: ruled ledger-line background, 2px top rule, huge serif headline, margin notes, primary button
   - `DarkGridSection`, `SplitSection`, `Section`
   - `Card` (2px green top rule), `Rows`, `Steps` (growing bars), `CTABand` (Vermilion)
   - `DashboardPanel` ("Today at your business"), `LedgerTable` (before and after, owed struck through), `ActivityFeed`
4. **Spacing:** use only the design system's steps (4, 8, 12, 16, 24, 32, 48, 72, 96, 136). Sections are 136px top and bottom on desktop and 88px on phones, and no two neighbouring sections share a background. The previews already follow this exactly.
5. **Breakpoints:** 1100px and 760px. Under 760px: 22px side padding, 88px section padding, nav links collapse into "Menu", grids become one column, headlines shrink via `clamp()`.
5. **Vermilion means "act now" only:** the primary button (one per view), money at risk (`risk-text` / `risk-on-dark`), the closing CTA band and the focus ring. Nothing else.
6. **Motion:** one moment on load only (headline words rising, bars growing, the owed amount struck through). Respect `prefers-reduced-motion`. No scroll fade-ins.
7. **Logo:** use the real logo SVG files. The design draws a stand-in. Ask Tobi for the files and leave a clearly marked TODO until then.
8. **Fonts:** Instrument Serif and Instrument Sans, plus IBM Plex Mono for status tags only. Self-host or use Google Fonts with `display=swap`.
9. **Accessibility:** real `<button>`, `<a>` and labelled inputs. Visible focus ring (2px Vermilion, 3px offset). 4.5:1 contrast. Touch targets of 44px or more.
10. **Pricing language:** always "a setup fee, then monthly", never "fixed price".
11. **Footer:** Privacy and Terms links on every page.
12. **Phone booking bar:** under 760px, a fixed bottom bar with "Free · 20 minutes" and the booking button on every page except the business check.
12. **Metadata:** site name "GREAM" everywhere, including `og:site_name`. A title and description per page.

## Content rules

- Copy is final. Do not rewrite it.
- Every figure in dashboards and ledgers stays labelled **"EXAMPLE"**.
- **No placeholders go live.** Every `[PLACEHOLDER]` is listed in FILL-BEFORE-LAUNCH.md. Build with them visible, and block launch until each is replaced.
- Brand name is **GREAM**. Contact: hello@greamhq.com. Booking: https://cal.com/greamhq/business-check

## Business check form

- Step 1 collects name, work email and company. Step 2 embeds or links the cal.com booking page.
- The confirmation screen has an optional form: role, team size, the result they want and roughly what the problem costs each month.
- On submit, store the answers (or email them to hello@greamhq.com) so the call can be prepared in advance. Use whatever the existing site already uses for forms. Validate the email, and require name, email and business.

## Done means

- [ ] Every page matches its preview at 1440px, 1024px, 768px and 375px wide
- [ ] No hard-coded colours; only the nine type styles are used
- [ ] Header, footer and sections are shared components
- [ ] The phone menu works; all nav and footer links work; old URLs redirect
- [ ] The business check works end to end and the answers reach GREAM
- [ ] Lighthouse: Accessibility 95+, Performance 90+ on mobile
- [ ] No placeholders live; Insights shows the three articles from content/insights

---

## Prompt to paste into Claude Code

> Read `gream-site-handoff/HANDOFF.md` and follow it exactly. Open the pages in `gream-site-handoff/preview/` and implement each one in this codebase, matching it pixel for pixel at 1440px, 1024px, 768px and 375px wide. Use `gream-site-handoff/design-system/` for every token and rule. Start with tokens and the shared components, then build Home, then the other pages. Show me Home before continuing.
