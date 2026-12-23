# Content Authoring Guide

This guide documents conventions for news articles and events. Agents search its headings and read complete task-relevant sections with bounded line ranges, not the entire guide. For news, Citations and Sources, Advocacy-forward writing conventions, Background research files, and Verifying sources and citation URLs are required in full alongside the editorial checklist and applicable structure sections. See `AGENTS.md` for the ordered content gate.

---

## Filename format

Both news and event files share the same naming pattern:

```
YYYYMMDD-##-descriptive-slug.md
```

| Part | Format | Notes |
|------|--------|-------|
| Date | `YYYYMMDD` | 8-digit date (e.g. `20250608`) |
| Sequence | `##` | Zero-padded integer starting at `01`; increment when multiple files share the same date |
| Slug | lowercase, hyphens only | 3–6 words derived from the title; no underscores or special characters |

**Examples:**
- `20250608-01-newcastle-pride-2025-lake-boren.md`
- `20250308-02-lgbtq-game-night-jackbox.md`
- `20241001-01-wa-state-election-guide.md`

To pick the sequence number, check existing files in the directory for the same date and use the next available number.

---

## News articles (`content/news/`)

### Frontmatter

```yaml
---
title: "Full Article Headline Here"
date: "YYYY-MM-DD"
order: 1
slug: "url-safe-slug-here"
image:
  path: "assets/images/news/YYYYMMDD-##-descriptive-name.png"
  alt: "Descriptive alt text describing the image content (50–250 characters)"
imageHeader:
  path: "assets/images/news/YYYYMMDD-##-header-name.png"
  alt: "One engaging sentence summarizing the article and enticing the reader to continue."
---
```

**Optional fields** — add only when the content warrants it:

```yaml
# A photo gallery (used for event-coverage articles with multiple photos):
carousel:
  images:
    - src: "assets/images/news/YYYYMMDD-##-photo1.png"
      alt: "Description of photo 1"
    - src: "assets/images/news/YYYYMMDD-##-photo2.png"
      alt: "Description of photo 2"
```

**Field reference:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `title` | string | Yes | Full article headline |
| `date` | string `YYYY-MM-DD` | Yes | ISO 8601 publication date |
| `order` | integer | Yes | Ordering among articles published on the same date; start at `1` |
| `slug` | string | Yes | URL-safe identifier matching the slug portion of the filename |
| `image.path` | string | Yes | Path to the feature image |
| `image.alt` | string | Yes | Accessible alt text (50–250 characters) |
| `imageHeader.path` | string | Yes | Secondary image shown at the top of the article body |
| `imageHeader.alt` | string | Yes | One-line article summary to promote engagement, displayed as a caption; **not** an image description |
| `carousel.images` | array | No | List of `{src, alt}` objects for a photo gallery (4–5 images typical) |
| `draft` | boolean | No | Omit by default. Set `true` only for an article the owner does not intend to publish soon, or to recall a published article. It hides the article from all listings |

**What NOT to include:** `author`, `tags`, `category`, `collection` — these fields are not used. Articles are organization-wide and organized by date only.

---

### Body structure

The frontmatter `title` renders as the page H1. **Do not use a `#` heading in the body.**

```markdown
:Dateline Opening paragraph with the core news fact. Newcastle, WA is the location;
open with the most important information (2–3 sentences).

## Section Heading

Body paragraphs expanding on the core fact. Use **bold** for key names, organizations,
and important terms. Use *italics* for publication titles and legislative bill names.

> "Block-quote format for substantial direct quotes from individuals."
> *Attribution name, Title*

### Subsection Heading

Additional detail. Use H3 for subsections within an H2 section; avoid H4 unless
the article has deep nested structure.

---

## Sources

[^1]: Author or organization. (Year, Month Day). *Title*. Site name. [https://full-url](https://full-url)
```

**Conventions:**

- **Headings:** H2 (`##`) for main sections, H3 (`###`) for subsections; no H1 in body
- **Opening:** Name the location (`Newcastle, WA`) and give the core fact in the first 2–3 sentences. Those sentences also say who is affected, why it matters to them, and the one action a reader can take. The full call to action stays at the end. Write for readers who may not be affected: they should see in seconds whether the piece concerns them, and why they may still want to act.
- **Bold** (`**text**`): key names, organizations, important terms
- **Italics** (`*text*`): publication/document/bill titles
- **Links:** `[Descriptive text](URL)` — always use descriptive link text, not bare URLs, **except** in the `## Sources` list itself, which uses footnote-style bare URLs instead (see below)
- **Block quotes:** `> "…"` for substantial quotes; inline quotes for short statements
- **Horizontal rule** (`---`): optional section divider between major content blocks
- **Sources section:** Required for articles citing external material. See "Citations and Sources (Wikipedia-style footnotes, APA7 entries)" below for the footnote-marker requirement and the reference-entry format.
- **Article length:** ~500 words for announcements; 1,500–2,500 words for news; 2,000–3,500 words for analysis/investigation. These are ceilings. Cut to the shortest version that still carries the evidence.
- **Skim path:** In a news article over about 1,000 words, the opening plus the H2 headings alone give the point and the action. The body holds the evidence for readers who want it.
- **Reading level:** Write for a high school reader: short paragraphs, plain words, one idea per sentence, each legal or policy term explained where it first appears. Aim for Flesch-Kincaid grade 10 or lower in body prose, excluding quotations, bill titles and citations. This is a guideline for the writer, not a build gate.
- **Lead angle:** Choose one lead angle before drafting: accountability (who decided, voted or funded), community impact (who is affected and how), policy mechanics and budget (what the text or appropriation does), or history and systems (the pattern it continues). Other angles become sections, not a second lede.
- **Dateline:** Open the article body with `:Dateline` (the MDC inline component) followed by the first sentence; the component supplies the location. Do not write `**Newcastle, WA** –` or `**Newcastle, WA**:` directly — the component renders the standardized format.
- **Em dashes:** Do not use em dashes (`—`) anywhere in article text or frontmatter. Use a comma, colon, or rephrase the sentence instead. En-dashes (`–`) remain correct for numeric ranges (e.g. time ranges, page ranges). The ban includes blockquote attributions: a `> — Attribution` line is also banned, write `> *Attribution Name*` instead.

---

### Citations and Sources (Wikipedia-style footnotes, APA7 entries)

Every specific factual claim drawn from an external source gets a numbered footnote marker where the claim is made, plus a matching entry in the closing `## Sources` section. Standard GFM footnote syntax (`[^1]` / `[^1]: ...`) renders natively as numbered superscripts with back-links, no custom component needed. Reference example: [content/news/20260906-01-federal-assault-transgender-youth-healthcare.md](../content/news/20260906-01-federal-assault-transgender-youth-healthcare.md).

**Inline markers:** the first time a specific claim appears in the body, put a footnote marker immediately after it, e.g. `finalized a rule titled *...*.[^1]`. Do **not** wrap the claim text in a hyperlink, the marker is the citation, the claim stays as plain prose:

```markdown
issued a formal declaration[^3] asserting that gender-affirming care for minors
does not meet "professionally recognized standards of health care"
```

**Reusing a source:** when the same source is cited again, reuse its number (`[^3]` again); never create a new footnote or duplicate reference entry. GFM numbers markers by order of *first* appearance and gives each repeat its own back-link. This applies inside tables as well as paragraphs. Facts with no traceable external source (background figures the article can't independently link, general framing) stay unmarked; don't invent a citation that has no real matching source.

**Sources section (footnote definitions, APA7 content):** define each footnote directly under `## Sources`, one per line, formatted as an APA 7th edition reference:

```markdown
## Sources

[^1]: Centers for Medicare & Medicaid Services. (2026, August 13). *Medicaid
program; prohibition on federal Medicaid and CHIP funding for sex-rejecting
procedures furnished to children*. Federal Register. [https://www.federalregister.gov/...](https://www.federalregister.gov/...)
[^2]: Washington State Attorney General's Office. (2026a, March). *Ninth
Circuit argument: Washington defends gender-affirming care against
unconstitutional attacks*. [https://www.atg.wa.gov/...](https://www.atg.wa.gov/...)
[^3]: Washington State Attorney General's Office. (2026b, September 2).
*Washington joins coalition challenging federal attack on gender-affirming
care*. [https://www.atg.wa.gov/...](https://www.atg.wa.gov/...)
```

Rules:

- **Author or organization first**, written the way the source itself identifies it. Don't invent a personal author or a legal case caption the source doesn't state. If no author or organization is identifiable, start the entry with the *italicized title* instead.
- **Date:** `(Year, Month Day)` when the source states a full date; fall back to `(Year, Month)` or `(Year)` rather than guessing a day the source doesn't confirm; use `(n.d.)` when no date is available at all.
- **Title in sentence case, italicized**, followed by the publication/site name if it differs from the author.
- **End with the bare URL as a working link** (`[URL](URL)`, i.e. the URL is both the link text and the target). This is the one place on the site where a bare URL is correct; it overrides the general "descriptive link text" rule used everywhere else in the body.
- **Numeric order, not alphabetical:** `[^1]`, `[^2]` and so on, matching first-appearance order in the body. Alphabetizing desyncs the numbers from their markers.
- **Same author, multiple separate works:** disambiguate the year in the reference text (`2026a`, `2026b`, in the order first cited). Each work still gets its own footnote number.
- **No blank line between footnote definitions**, and nothing after the last one: GFM reads an unindented line right after a definition as part of it.

---

### Graphical election snapshots

For authored graphical election snapshots, use the reusable `::election-results` MDC block. See [Election results authoring](election-results.md) for tested YAML syntax, candidate and measure encoding, source slots, status evidence and fixture verification.

### Advocacy-forward writing conventions (sensitive historical/political news)

For articles covering movement history, government policy, discrimination, or corporate accountability, follow the full checklist at [`docs/editorial-checklist.md`](editorial-checklist.md). This is an advocacy site: articles on anti-LGBTQ+ policy, legislation, or the people and organizations behind them reach a critical, evidence-backed conclusion, not a neutral "both sides" summary. Highest-signal rules (item numbers are the checklist's):

- **Be critical, and back it with evidence.** State who a policy harms, not just what it does, and cite the evidence: the bill's own text, named experts, official analyses.
- **No neutral formats.** Results, news updates and briefs carry the same stance as analysis (see "The stance applies to every format"): restate our position after a vote, cut caveats that give the reader no information or action, write headings that say why the story matters to LGBTQ+ people and read in the right direction at a glance, and end with a call to action, not "both sides" balance.
- **Fact-check supporters as rigorously as opponents.** Verify their checkable claims (statistics, legal arguments, cited authorities); report when one doesn't hold up and show the evidence, not only the opposing campaign's rebuttal.
- **No deficit framing** (1): don't define people primarily through trauma, poverty or "nothing left to lose"; describe the conditions they faced and preserve their agency, relationships and goals.
- **Don't romanticize violence or deprivation** (2): not "threw the first punch/brick" but "resisted," "sustained," "organized," "built."
- **Don't conflate overlapping identities** (3): transgender people, drag performers, sex workers and unhoused people are not interchangeable. Never assign a modern identity label to a historical figure without direct support.
- **Attribute hostile or coded language** (5): never narrate it as neutral; quote terms like "gender ideology" or "biological truth" and name who used them.
- **Contextualize outdated terminology** (6): keep real historical names, quotes and archival wording, note that it is outdated as a general label, and don't silently modernize proper nouns.
- **Name institutions and decision-makers** (7), not identity groups such as "the movement," "gay men" or "lesbians," and name the donor, legislator, spokesperson or executive when a filing, quote or roll call ties them to it.
- **Avoid stereotyped adjectives** (8) such as "loud," "outlandish," "militant" for marginalized people; describe conduct.
- **Limit absolute claims** (11, 12): "every," "first," "only," "quietly," "deliberately" need independent verification; prefer "among the earliest," "helped influence."
- **Run item 20's paragraph-level language check** before publishing.

### Background research files (`docs/research/`)

Recurring subjects (an organization, a political committee, a specific individual) get a standing background file in `docs/research/`, e.g. [`docs/research/lets-go-washington.md`](research/lets-go-washington.md). When an article names a subject with a file, check it and fold in context for a reader who has never heard of them; don't drop the name in bare. Useful context: what they are, track record, funding pattern, and compliance or legal issues on record, hedged to the file's own confidence level (an open investigation is "unresolved," not a finding). If a subject central to an article has no file, consider building one with the `research` skill before publishing. Keep files updated as claims are verified, including corrections to their own earlier claims.

For a subject in a developing or multi-part story, keep a dated `## Timeline` section in its file: one line per verified event with the date (America/Los_Angeles), what happened, and the source number. Add each new verified event when it is learned, and link the article that covered it so later articles stay consistent with earlier ones. Mark an event the file has not yet verified as unverified rather than leaving it out.

### Verifying sources and citation URLs

- **Washington bills and initiatives:** `sos.wa.gov` ballot-initiative PDFs return 403 to automated fetches (`WebFetch`); `lawfilesext.leg.wa.gov` enacted-bill PDFs usually work. Read the fetched or saved PDF pages directly to see the strikeout and underline markup. That is the only reliable way to confirm what an initiative changes versus current law, so do not rely on a secondary summary.
- **`federalregister.gov` blocks bots inconsistently; this is not a dead link:** it can serve an `unblock.federalregister.gov` reCAPTCHA wall to `WebFetch`, `curl` and even a real Playwright browser, on one request and not the next. One `200` with the document's real title and text confirms the citation; a later CAPTCHA redirect does not mean the URL is broken. If a reader reports a broken Federal Register link, suspect this wall first and verify the document with a plain fetch before concluding the citation is wrong.
- **A URL that 404s may be an encoding problem, not a dead source.** Try `%20` for spaces (a `+`-encoded PDF path can 404 where `%20` opens). If a source still will not open, do not cite it as read: cite another document you did read, or say in the PR that you could not open it.
- **Search snippets and truncated extracts are not sources.** Extraction tools cut long pages into a head and a tail and save the full text to a cache file. Read or grep the cached file before quoting, and re-read it when two outlets disagree.
- **Verify images by looking.** If the image tool returns no description, the image is unverified. Do not write alt text or report "viewed, matches" from the prompt alone; use a second method or flag it for the reviewer.
- **Run the review skills before the PR, not after:** `fact-check` (claim by claim against the source), `content-check` (conventions), then the `content-reviewer` checklist. CI and the build do not check claims.
- **Checking that a source link resolves:** `playwright-cli` (a real Chromium browser) is the most reliable check, because bot-defensive sites can answer `curl` and `WebFetch` differently. For sites without JS bot walls, NCBI E-utilities confirms a PubMed or PMC citation's real title and authors when the HTML page is behind a cookie wall: `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&id=<PMID>&retmode=json` (or `db=pmc`).

---

## Display order and special cases

- **News** sort by date descending, then by `order`.
- **Events** sort by date ascending, then by `order` **descending** within the same date: the highest `order` displays first. Use this to group related same-day events, for example a festival and its sub-event.
- **Council members** are ordered by the `position-N` prefix in the filename.
- **Council portraits** are real official photos sourced from `newcastlewa.gov`, not AI-generated (unlike news and event images).

---

## Events (`content/events/`)

### Frontmatter

```yaml
---
title: "Event Title Here"
date: "YYYY-MM-DD"
order: 1
slug: "url-safe-slug-here"
image:
  path: "assets/images/events/YYYYMMDD-##-descriptive-name.png"
  alt: "Description of the promotional graphic or photo (50–250 characters)"
link:
  text: "Get Tickets"
  target: "https://eventbrite.com/e/..."
---
```

**Field reference:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `title` | string | Yes | Full event name |
| `date` | string `YYYY-MM-DD` | Yes | ISO 8601 date of the event |
| `order` | integer | Yes | Ordering among events on the same date; start at `1` |
| `slug` | string | Yes | URL-safe identifier matching the slug portion of the filename |
| `image.path` | string | Yes | Path to the event promotional image |
| `image.alt` | string | Yes | Accessible alt text (50–250 characters) |
| `link.text` | string | Yes | CTA button label — e.g. `"Get Tickets"`, `"Sign Up Now"`, `"Email for Details"`, `"RSVP"` |
| `link.target` | string | Yes | Full URL (`https://…`) or email link (`mailto:person@example.org`) |

**Events do NOT use** `imageHeader`, `carousel`, or `draft`.

---

### Body structure

```markdown
**Opening sentence highlighting the event**, stating what it is and why to attend.

Join us on **Saturday, March 8, 2025, from 7:00–8:30 PM** at [Venue Name], [City].

This event is open to [audience description, e.g., "LGBTQ+ youth ages 13–22"].

[Additional details about activities, format, accessibility, cost, etc.]

To attend or for more information, [contact method matching the link.target field].
```

**Conventions:**

- **Date/time format:** Full prose, e.g. `Saturday, March 8, 2025, from 7:00–8:30 PM`; use an en-dash (`–`) for time ranges, not a hyphen
- **Location:** Write in prose, not as a structured field
- **Age/access requirements:** Include when applicable (e.g., `"ages 11–22"`)
- **CTA:** End with a sentence that matches the `link.target` (e.g., "Email us at …" for a `mailto:` link, or "Register at [site]" for a URL)
- **No sources section** for events
- **Event length:** 2–4 short sentences total. State what the event is, date/time, location, cost, and how to register or get more info. Do not include bullet lists, sub-sections, or extended descriptions; keep it scannable.
- **Em dashes:** Do not use em dashes (`—`). Use a comma or rephrase instead. En-dashes (`–`) are correct for numeric ranges.
- **No registration or ticketing URL:** link to the primary organizer's website with `link.text: "More Information"`.
- **CTA position:** the `link` button always renders after the body text (`pages/events/index.vue`), so event body copy should say "link below", never "link above".
- **Photo credit:** the optional `image.credit` field (events only) renders as a small "Photo: {name}" line under the image (`composables/useEvents.ts`, `pages/events/index.vue`). Use a name only, never phone numbers or contact info.

---

## Image asset conventions

| Content type | Directory | Filename format | Preferred format |
|---|---|---|---|
| News | `assets/images/news/` | `YYYYMMDD-##-descriptive-name.png` | `.png` |
| Events | `assets/images/events/` | `YYYYMMDD-##-descriptive-name.png` | `.png` |
| Council members | `assets/images/council-members/` | `YYYYMMDD-##-name-descriptor.jpeg` | `.jpeg` |

**Alt text rules:**
- `image.alt`: 50–250 characters describing the visible image. News `imageHeader.alt` is a one-sentence engagement teaser, not image alt text
- Describe what is actually in the image, not the article topic
- Do not repeat the article title verbatim
- Include scene context for photos (people, setting, objects, mood)

**Example alt text:**
> `"A diverse crowd celebrates at Lake Boren Park with rainbow flags and banners on a sunny afternoon."`

**Credit line for openly licensed photos (news):** when a news image is an openly licensed photo (for example from Wikimedia Commons) instead of a generated or supplied one, end the body with an italic `*Image credits: ...*` line just before `## Sources`. For each image give the title, the author, the license as a link, the changes made (for example "cropped and resized") and a link to the source page. For a ShareAlike license such as CC BY-SA, add that the adaptation is shared under the same license. Events use the optional `image.credit` field (a name only) instead. See [`content/news/20261110-01-i638-lawsuit-filed-king-county.md`](../content/news/20261110-01-i638-lawsuit-filed-king-county.md) for an example.

---

## Image generation prompts

For best practices, parameters, lighting reference and tool comparison, see [`docs/image-generation-guide.md`](image-generation-guide.md). Use the rules below for DALL-E or Midjourney prompts for every image slot in an article or event, matching the existing site aesthetic.

### General rules

- **No text in AI images** — generate without any text or logos; add text overlays in Canva or Figma afterward if needed for event graphics.
- **Avoid relying on accurate flag rendering** — AI misrenders Pride and transgender flags. Describe the flag colors as abstract color references instead (e.g., `light blue, pink, and white color palette`). If accurate flag imagery is essential, source a real photo from [Unsplash](https://unsplash.com) or [Pexels](https://www.pexels.com) rather than generating it with AI.
- **Inclusive representation** — depict LGBTQ+ community members with diversity in age, race, body type, and gender expression. Avoid stereotypes.
- **Match the content style** — civic/political articles call for photorealistic documentary photography; social/party events call for graphic-design promotional artwork (see style guide below).
- **No real people** — do not reference specific named individuals or public figures.
- **Plan and review emotional coverage** — follow the [emotional brief and image review](image-generation-guide.md#emotional-brief-and-image-review) for each slot, including the feature thumbnail and the relationship between paired images.

### Aspect ratio reference

News source files use 1792x1024 (7:4), composed with safe margins for 16:9 landscape display crops. Source pixels are not an exact 16:9 ratio. Events use 1024x768 (4:3). Verify exact source dimensions separately from composition/display cropping.

| Image slot | Where it renders | Display composition | Required source pixels | Midjourney flag |
|---|---|---|---|---|
| `image` (news feature) | 180px-tall thumbnail in 3-col grid | 16:9 | `1792x1024` | `--ar 16:9` |
| `imageHeader` (news) | 511px wide, centered column, cropped to landscape | 16:9 | `1792x1024` | `--ar 16:9` |
| `carousel` images | Full-width responsive carousel | 16:9 | `1792x1024` | `--ar 16:9` |
| `image` (events) | `img-fluid` in 2-col layout | 4:3 | `1024x768` (compatible generator; not DALL-E 3) | `--ar 4:3` |

### Choosing photo-style vs. graphic-design style

| Content type | Use this style |
|---|---|
| Civic events, council news, protests, outdoor activities, commemorations | **Photorealistic photography** |
| Social events, game nights, parties, workshops | **Graphic design / promotional poster** |
| Pride celebrations, festivals | Either — match what the article describes |

---

### Prompt templates and generation

Use `.agents/skills/image-prompt/SKILL.md` for canonical manual photo/graphic templates; use `.agents/skills/generate-images/SKILL.md` for actual Codex generation, save instructions, retries and visual verification. Do not maintain parallel scene examples here: templates must carry the exact racial-diversity clause, a subtle LGBTQ+ accessory motif, approved lighting, and no generated text/logos/flag artwork.

Keep each manual generator's visual prompt separate from output path/pixel metadata. Compose for the slot's emotional brief and display crop, then verify the real file and dimensions before writing `image.alt`; the news `imageHeader.alt` remains an engagement teaser. Supplied real photos and explicit edits follow the next section, not an automatic generation rule.

---

## Working with provided images

When the user provides an image alongside article or event text:

- **Identify the image's purpose.** A flyer, screenshot or design reference guides style and can supply visible event details; do not automatically use it as the article asset. Extract its palette, mood, composition and any visible factual information, verifying organizer details before publication.
- **Honor a supplied real photo or requested edit.** If the user explicitly provides a photo for use or asks for an edit, use that input rather than silently replacing it with generated art. Check photo credit metadata; events support optional `image.credit` (name only).
- **Generate only unfilled slots.** The `generate-images` skill owns actual local Codex generation and dimension/visual verification. User-supplied real photos and explicitly declined AI generation skip that slot. Prompts-only output is a per-slot fallback after the skill's documented failure limit, not the default.

Read the complete applicable image guide sections before writing prompts; never infer visible content from a prompt alone.

---

## Step-by-step: Creating a news article from raw text

This recipe is not a complete publishing workflow. Apply AGENTS.md's content gate before drafting and after writing: source reads, exact quotations, fact-check, content-check, reviewer, actual image generation/inspection, and static verification.

1. **Verify the publication date** in `America/Los_Angeles` → derive the `YYYYMMDD` prefix. A source's event/reporting date is not automatically the publication date
2. **Check `content/news/`** for files with that date prefix → pick the next `##` sequence number
3. **Derive the slug** from the headline: lowercase, hyphens only, 3–6 words (e.g. `"Newcastle Pride 2025"` → `newcastle-pride-2025`)
4. **Set the filename:** `YYYYMMDD-##-slug.md`
5. **Write frontmatter:** fill `title`, `date`, `order`, `slug`, and `image` (path + alt)
6. **Add `imageHeader`** with a distinct image for the top of the article and a one-line engagement caption
7. **Add `carousel`** if the article covers an event and multiple photos are provided
8. **Write the body** per "Body structure" and "Citations and Sources" above

---

## Step-by-step: Creating an event from raw text

> **⚠ Date check first:** If the event date is today or in the past, **stop and warn the user** before creating anything. Do not create events for dates that have already occurred.

1. **Verify the event date** and compare it with today in `America/Los_Angeles` → derive the `YYYYMMDD` prefix
2. **Check `content/events/`** for files with that date prefix → pick the next `##` sequence number
3. **Derive the slug** from the event name (lowercase, hyphens, 3–6 words)
4. **Set the filename:** `YYYYMMDD-##-slug.md`
5. **Write frontmatter:** fill `title`, `date`, `order`, `slug`, `image`, and `link` (text + target)
6. **Write the body** per the event "Body structure" above, with bold highlights in the opening sentence
