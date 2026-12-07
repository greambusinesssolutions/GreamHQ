# GREAM · The Ledger system

Version 1.2 · November 2026. How GREAM Business Solutions looks, sounds and presents itself on every document, screen and conversation. This system replaces the separate Brand Guidelines v1.0 PDF, the Brand and component sheet and the hard-coded values in the website: where they disagreed, the decision below is the one that stands.

**Products · Solutions · Services.** Your Business. Greater Possibilities.

## The idea

Hairline rules, a ledger-like grid and one accent with one meaning. In a ledger, red ink marks what is owed; in ours, Vermilion marks **money at risk and the action that fixes it**, and nothing else. Serif headlines carry the voice in one plain line, a clean sans does the work. The test for anything we send: is it organised, credible, thoughtful and professionally run?

## Content fundamentals

GREAM is intelligent, reliable, ambitious, direct, practical and professional.

| Rule | In practice |
|---|---|
| Lead with them | Start with the client's situation, not with us. |
| Be concrete | Numbers, names and days beat adjectives. |
| Prove it | Proof before claims. Never invent results, clients or figures. |
| Say it plainly | "Every enquiry gets a reply", not "AI-powered automation". |
| One idea per sentence | No hype words: leverage, end-to-end, transformation, seamless. |
| Labels say what happens | A button or answer matches its result exactly. |
| Headings say something only we would say | "You talk to the people who build it", not "People who care about your business". |

Write | Not
---|---
Every enquiry gets followed up, even when you're busy. | We leverage AI-powered automation solutions.
Know who asked, what happens next and what has been paid. | End-to-end digital transformation.
We tell you if you don't need us. | Trusted by hundreds of businesses.

**Questions match their answers.** A yes/no button needs a yes/no question: "Is there one place where you see every enquiry?", not "Where do your enquiries arrive?"

**Placeholders** are `[SQUARE BRACKETS IN CAPITALS]`, highlighted. Nothing goes out, on paper or online, with a placeholder left in.

## The delivery process: one list everywhere

Clients see the same six steps on the website, in proposals, in the scope and in the portal:

1. **Understand** – how enquiries, customers, orders and payments run today.
2. **Find the gaps** – where opportunities are lost and work is manual.
3. **Design** – the system, workflows and connections.
4. **Build and test** – before it reaches everyday use.
5. **Get your team using it** – training and adoption.
6. **Keep it working** – with a support plan, after launch.

A scope's weeks map onto these steps (for example Week 1: Understand, Find the gaps, Design). The journey map phases (Attract, Convert, Diagnose, Deliver, Grow) are an internal view and are not shown to clients.

The free business check is one flow of **four** steps: About you, Your business, What to improve, Choose a time. Count the whole flow in every "Step X of Y".

## Visual foundations

### Colour

Balance: about **60% light ground** (`mist`, `sage`, `paper`), **30% Ledger Green** (`green`), **10% Vermilion** (`action`). Vermilion is never a large background, except the one closing call-to-action band.

**Vermilion means act now.** Use it only for:

- **Actions:** the primary button (one per view) and the closing call-to-action band.
- **Money at risk:** amounts owed or overdue, the revenue-at-risk figure, the owed bar in a visual. Use `risk-text` on light grounds and `risk-on-dark` on green.
- **Focus:** the 2px focus ring.

Everything else is Ink. Links, small labels, step numbers, "Example" tags, decorative top rules, nav underlines and hover lines are Ledger Green (`accent-text`) on light grounds and Mist (`accent-on-dark`) on green. Links show they respond by thickening their underline on hover, not by changing colour.

- **Text on Vermilion is always white** (`paper`, 4.88:1). Mist on Vermilion is 4.37:1 and fails for small text: this applies to bands and labels too.
- **No accent words.** Headlines are one voice: no single word set in italic or a second colour.
- Names are fixed: **Body** is #3B4843 (`text`); **Moss Grey** is #4A5752 (`text-muted`).
- `error` (#A11D3C) is for form errors only, never a status.
- Status colours: one set of eight in five families (see StatusTag). Never colour alone: the word says it too.

Every text pair in this system passes WCAG AA (4.5:1). CMYK values for print are conversions: confirm with a printed proof. Ledger Green CMYK 70 0 19 83 · Mist 1 0 2 5 · Vermilion 0 67 85 21 (approx.).

### Type

Two type systems, one voice. Never more than two typefaces on a page.

- **Brand** (website, marketing, social, signage, portal, email): Instrument Serif for headlines and big statements, Instrument Sans for everything people read quickly, numbers and labels included. Labels are sentence case ("Step 2 of 4", "Projects delivered"), never tracked-out capitals. IBM Plex Mono is kept only for status tags and the logo line. All free from Google Fonts.
- **Office** (Word, Excel, PowerPoint, email templates): Georgia headings, Arial text. Installed everywhere, so documents print the same for every client.

On screen use only the nine digital styles in Typography; every size in code rounds to one of them.

### Space and layout

Spacing steps: 4, 8, 12, 16, 24, 32, 48, 72, 96, 136 (`space-*`). Content sits in a 1260px column with 48px gutters (22px on phones). Sections breathe at 136px on desktop and 88px on phones. Layout changes at 1100px and 760px using container queries.

Corners are square: `radius-sm` (2px) on everything. Hairlines, not shadows; the one raised element per page uses `shadow-card`.

Touch targets are at least 44px. Focus is a 2px Vermilion ring with a 3px offset. Respect reduced motion.

### Page patterns

- **One bold moment per page.** Give it the space and the display size; keep the sections around it quiet.
- **Vary the section shapes.** Don't stack heading-left, text-right sections one after another. Mix a stacked statement, a split, a full-width band and a grid, and give neighbouring sections different grounds (green, sage, paper, mist).
- **No eyebrow labels** above headings, and no "A · B · C" strings as decoration. The heading says what the section is.
- **No arrows** appended to buttons or link text. A whole clickable row may end with one arrow as its link sign.
- **Numbers only for sequences.** 01, 02, 03 are for real steps, like the six delivery steps, not for lists of services.
- **Motion answers people.** One orchestrated moment on load (a headline rising in, a working example) and responses to hover, tap and open. No fade-ins on every section as you scroll.
- **Clickable cards** answer the pointer: the border darkens and the title underlines.

### Documents (A4)

Margins 20mm sides, 18mm top, 16mm bottom; 12 columns, 4mm gutters (labels 3, content 9). Header: mark or logo left, document type and reference right in label style, thin Ledger Green rule below. Footer: registered name, registration number and email left, "Page X of Y" right (not on covers), thin grey rule above. Tables: Ledger Green header, no vertical lines, numbers right-aligned, currency code in the header. A table and its total never split across pages. Vermilion only for amounts overdue or owed.

References: `GR-[TYPE]-[YEAR]-[NUMBER]`, never reused – QUO, PRO, SOW, INV, PFI, RCT, CRN/DBN, CR, PO. Example: GR-SOW-2026-0042, never "GR-0042". Files: `GREAM_[Type]_[Client]_[YYYY-MM-DD]_v[N].[ext]`. One currency per document; show the three-letter code once near the total (₦1,250,000.00 · Amount (NGN)).

## Logo

Three bars that grow and settle into order; the last, in Vermilion, is the result. It also reads as Greater Possibilities, step by step.

- **Primary**: Ledger Green on Mist or white. **Reverse**: Mist on Ledger Green, bottom bar stays Vermilion. **Mark**: icons, favicons, avatars and small spaces only.
- One lockup line: **BUSINESS SOLUTIONS**. "Products · Solutions · Services" is a tagline set separately (utility bar, document footers), never inside the logo.
- Clear space equals the height of the mark on every side. Minimums: full logo 120px on screen (30mm print); mark alone **24px** (6mm print). The nav uses 26px.
- Use the logo files, never live type: a typed wordmark renders in different fonts in different apps. Do not stretch, recolour, place on Vermilion or add effects.

## Iconography

Simple line icons, `icon-stroke` 1.5px on a 24px grid, square ends, no fills. Ledger Green by default; Vermilion only for an icon that marks an action or money at risk. No filled, 3D or glowing icons, and no emoji.

## Imagery

Real workplaces, real hands at work, real screens; natural light; calm framing with space for text. Slightly cool, low saturation; on green panels a duotone of Ledger Green and Mist. Avoid handshake stock, robots, glowing brains, blue AI gradients, and invented clients or results. Prefer simple flow diagrams built from bars and hairlines over illustration.

## Using this system

Load `tokens.css` and `components/bundle.css`, wrap content in `.gr` (and `.gr-dark` for Ledger Green sections), and use the component classes (`gr-btn`, `gr-tag`, `gr-input`, `gr-stepper` …). Each component's guidelines are on its card. Hard-coded hex values outside tokens are not allowed.

## Decisions made in v1.2

| Topic | Was | Now |
|---|---|---|
| Vermilion | Action and emphasis: links, accent words, eyebrows, decorative rules | **Act now only**: primary actions, money at risk, focus |
| `accent-text` / `accent-on-dark` | Vermilion text / Coral | **Ledger Green / Mist** (links and labels) |
| Money at risk | No token | **`risk-text` #B23A1A, `risk-on-dark` #F58A66** |
| Accent words in headlines | Italic, coloured | **None**: one voice |
| Labels | Uppercase IBM Plex Mono, tracked | **Instrument Sans, sentence case, 13px**; mono for status tags and the logo line only |
| Eyebrows above headings | On every section | **None** |
| Arrows on buttons and links | On most | **None**, except one at the end of a clickable row |
| Numbered lists | Any list | **Real sequences only** |
| Scroll motion | Fade-ins on every section, word-by-word headings | **One moment on load**, plus responses to people |

## Decisions made in v1.1

| Topic | Was | Now |
|---|---|---|
| #3B4843 | "Body" in guidelines, "Moss grey" on the sheet | **Body**; Moss Grey is #4A5752 |
| Mark minimum | 24px or 26px | **24px** (26px is the nav size) |
| Logo line | Two versions | **Business Solutions**; the tagline sits apart |
| Statuses | Three different lists | **One set of eight** |
| Error colour | Undefined, two reds in code | **`error` #A11D3C** |
| Text on Vermilion | Mist in places | **White only** |
| Delivery process | 6, 5 and 4-stage versions | **Six steps everywhere** |
| Step counts | "Step 2 of 2" after a 3-step form | **One four-step flow** |
| References | "GR-0042" on screens | **GR-SOW-2026-0042** |
| Icon stroke | 1.5 to 2px | **1.5px** |
| Colours in code | 42 hex values | **33 tokens** |
| Type sizes in code | 30 sizes | **9 digital styles** |
| Spacing in code | 40 values | **10 steps** plus 2 phone values |

Still to add: outlined wordmark SVGs (Primary and Reverse) from *01 - Brand Identity / Logo*, and the line icon set.

Questions about the brand: hello@greamhq.com. If something here doesn't cover your case, choose the simpler option and ask before sending.
