# Website design and publishing policy

## Canon boundary

The private MeridianCourtArchive is the source of truth for canon, artworks, release approvals and ongoing development. This public site is a curated publication, not a mirror of the archive.

Before publishing:
1. Verify material against the authoritative archive.
2. Confirm its specific public release approval.
3. Prefer spoiler-light descriptions and label future deep-dive spoilers.
4. Exclude prompts, drafts, private decisions and unreleased stories.
5. Never infer canon from symbolic imagery or fill unknown periods of history.
6. Verify official listening links; do not invent them.

## Included (released)

- Arc Ø — The Last Architect
- Arc I — The Path Within
- Arc II — Beyond the Veil
- Arc III — The Shattered Horizon
- Arc IV — The Unwritten Dawn
- Arc V — The Lives Between (released 16 December 2026; Locked Canon 20 December)
- Chronicles · Meridian — All That Might Have Been
- Chronicles · The First Circle — What Tomorrow Costs (released on Suno 11 November 2026)

## Excluded
- Unreleased Arcs VI–VIII and Resonance Cycle development
- Internal governance, experiments and novel drafts

## Visual continuity

Use rich blacks, warm gold and restrained ivory alongside the secondary colours of individual released albums.

Approved released album covers, master logo and artwork are now present in the public repository. CSS and SVG fallback artwork remains decorative, not canonical evidence. Never hotlink the private archive.

## Next passes

Maintain verified music links and approved artwork; review responsive accessibility and source fidelity. Approved released album pages are already published.

## Public Codex / Archive readers (2026-10-20)

The public Archive is now a curated search index of released character, location and phenomenon summaries plus 35 original spoken Archive narrations from Arc Ø–IV and the released Meridian Chronicle. Narrative transcripts were extracted only from each Locked Canon file's **Official Narration**, **Final Script**, **Lyrics**, **Narration** or **Archive Script** section, not from Suno prompts, creative notes or unreleased documents.

Readers must actively open spoiler-aware record panels. The reference entries are editorial summaries of released source, not independent canon. They must be corrected against the canonical source if it changes. All 35 narrations should receive a human cross-check against released audio before claiming word-for-word audio equivalence; notably the Locked Canon file for **Arc I — The First Page** contains only a very short script.

**Secret material:** New hidden-fiction material may be prototyped only at the creator's explicit request; until reviewed it is presented as unverified in-world testimony, not promoted to Locked Canon. A concealed client-side message is discoverable in publicly hosted HTML/JavaScript and is never confidential.


## Website-only Unindexed Record prototype (2026-10-20)

The creator requested an original **new** hidden mystery, plus a parchment-and-black-gold Codex inspired by two **old, non-authoritative visual references**. The images' former character descriptions, law names and implied events are NOT canonical sources.

The hidden three-mark route is seeded into the published Seeker character page, Hall of Architects location page and Arc I Archive I reading page; collecting all three browser-local marks makes an unlisted route readable. Mark progress is stored only in this browser, without account services or tracking. Browser source can be inspected; this is a discoverable story puzzle, **not** a security boundary.

**The Unindexed Record — The Shoreless Light** is new, original website-exclusive story material written for this experiment. Its supposed testimony is **unverified within the fiction** and is not presented as a discovered fact about any established Court era, institution, place, character or system. It is not automatically Locked Canon. The creator may approve, revise or decline its future narrative consequences. No unreleased Arc, Chronicle, lyrics or novel text is reproduced in it.

## Court registry labels and transcript identifiers (20 October 2026)

The public site presents the reader with a fictional **Initiate / Clearance I** designation and sealed higher-clearance annex. This is a purely in-universe interface: not an actual membership system, not a new established Court hierarchy and not proof that unpublished files exist. The actual release boundaries above remain in force.

Display precise spoken identifiers when the narrator announces an entry number: Arc II uses 11903–11908; Arc III uses 8174, 11902, 431, 9201, 0900 and 0001 (preserve the leading zeros); Arc IV uses 1–5. Arc Ø narrations do not speak numbers, but six Locked Canon source headings explicitly list 001, 014, 274,119, 618,442, 1,482,903, 1,482,904; the seventh is an unnumbered recovered Archive. Arc I and the released Meridian Chronicle do not announce record IDs, so use their canonical ordinal sequence in Roman numerals. See `src/data/archive-identifiers.ts` for identifiers and their evidence classification.

The external-facing remarks about publication status, working canon and production restrictions were replaced with fictional registry language. Keep those safeguards in private development and policy documents, not rendered as part of the fictional records.

## Volume II companion-book presentation (20 October 2026)

The Archive entry point is now an aged parchment, two-leaf **book contents and index** instead of a card grid. Chapter tabs select people, places, phenomena, narrated Archives or the full register. Search and volume filtering sit within the illustrated facing page. Entry-number matching and in-world Initiate / Clearance I framing remain unchanged. A short decorative cover-opening animation plays when opening the Archive from elsewhere; it is skipped on reduced-motion devices and when returning to a chosen chapter. iPhone stacks the two leaves vertically without hiding content.

Nineteen unique **first-pass archival illustration plates** live under `public/images/codex/`, one for each of the eight characters, nine places and two phenomena. These are custom SVG interpretive concept illustrations (not approved photorealistic canon portraits or verified historical depictions), rather than repeated album covers. Spoken Archive pages continue to display the relevant approved album artwork. The original official logo/covers are unchanged. Final painterly character likenesses and environmental paintings require creator review before being considered canonical visual references.

The hidden Seeker / Hall of Architects / first Arc I narration marginalia, browser-local puzzle state, and Unindexed Record remain accessible. In-world clearance notices have **no security or authorisation function**; unreleased chapters and sensitive information stay outside this public repository.

## Approved portrait intake workflow (2026-10-20)

The source of truth for *which artwork is approved* remains the creator's explicit review; never upload an unapproved character image simply because it exists. The `artwork/inbox/` folder is a publication intake only. The GitHub Actions `publish-codex-artwork.yml` processor validates a Codex slug, prepares a WebP, updates `src/data/codex-artworks.json` and removes the inbox image. Only reference profiles can receive this override: narrated Archives still use official approved album covers. The master logo and released covers are untouched.

The inbox is part of a **public GitHub repository**; no unreleased projects, private images or secrets may be placed there. User upload and workflow authorisation are necessary; the current assistant cannot write local generated binary images using the GitHub connector, although it can create and edit repository text, metadata and automation. Conversion via Pillow removes original EXIF metadata from output. Normal Git history retains prior submitted binaries. The creator-approved Meridian Asteris image has been prepared for this process but is **not published to the website until uploaded to the inbox**.

## Meridian Asteris image publication (20 October 2026)

The approved Meridian portrait was uploaded to the GitHub artwork inbox on 20 October 2026 and the automatic upload was initially rejected solely because the local filename did not match the canonical Codex slug. The actual uploaded binary was renamed to `meridian-asteris.webp` without modifying its content; the subsequent **Publish approved Codex artwork** workflow completed successfully and wrote `public/images/codex/meridian-asteris.webp` plus its `src/data/codex-artworks.json` mapping. The temporary inbox is now empty. This approved image is a creator-approved visual interpretation, not additional story canon. To ensure the generated image is deployed, this documentation change triggers a fresh website deployment after the bot's publishing commit; workflow commits made using the GitHub Actions token do not necessarily re-trigger the Pages deployment.

## Current public artwork and hidden-record status (28 October 2026)

The approved released-album covers, site logo and profile artwork are now referenced by the website; earlier 'next phase' statements above are historical notes, not current publication status. All 19 Codex character/place/phenomenon artwork overrides are recorded in `src/data/codex-artworks.json`. The hidden three-mark route and **The Unindexed Record — The Shoreless Light** are published, including the separate notebook-style sketch at `public/images/codex/the-unindexed-record.webp`. The creator approved this as a website-exclusive mystery, **not** as confirmed historical testimony or Locked Canon. The secret sketch must not be added to the 19-reference Codex artwork manifest.

The released catalogue now includes Arcs Ø–IV, Chronicles · Meridian and Chronicles · The First Circle. The creator confirmed release of *What Tomorrow Costs* on 11 November 2026. Arc V was excluded pending publication at the time of that update. Official listening links must be verified before publication. The artwork publishing workflow and Pages deployment workflow are separate; verify that both complete and that the deployed asset is refreshed before declaring publication successful.

## First Circle publication boundary (11 November 2026)

Publish only the approved First Circle narrative and five Archive scripts, never the private Suno production prompts. The original album cover is approved; an optimised WebP derived from the creator-supplied image is now published in `public/images/chronicles-first-circle-what-tomorrow-costs.webp`. Do not substitute newly imagined artwork. Without a verified Suno album URL, do not create a listening link. The First Circle story's direct institutional connection to the later Court remains unresolved.

## First Circle Codex expansion (11 November 2026)

The public register now contains **28 editorial reference entries and 40 released narrated Archives**. The nine new historical references cover the five named First Circle protagonists, the two unnamed affected worlds, the original twelve's deliberative practice and Adaptation. The new `history` category distinguishes historical decisions and institutions from physical phenomena. These entries draw from approved Locked Canon, not from draft alternatives. Do not infer names for the other seven original participants, identify the unnamed worlds with later places or equate Adaptation with the later Continuance.

New records are marked `artworkPending` and display a textual panel until the creator approves an illustration. Both individual records and the Atlas/related-record views check the approved artwork manifest first, so a processed image replaces the placeholder automatically. The approved artwork intake whitelist now includes the nine references stored in `src/data/first-circle.ts` while continuing to reject unapproved or unreleased entries.


## Arc V and official listening integration (20 December 2026)

The creator explicitly approved Arc V's promotion to Locked Canon. The catalogue, homepage feature, chronology and story guide now include Arc V, using the exact approved archive cover PNG. Publish only released story evidence and the four approved narration scripts, not private prompts or later Arcs. The public Codex has 35 reference records and 44 narrations; the seven new Arc V illustrations remain pending individual creator approval. The intake whitelist now includes their slugs. No authenticated counterpart Court, visitor identity or cause of the anomalies is established.

The centrally maintained `src/data/listening.ts` registry contains verified public Suno links for all eight albums and 140 recordings in service order, plus official artist profiles and confirmed complete album links on other platforms. Only include an album-level link to a complete public release; incomplete/unverified platform availability is omitted rather than inferred. Direct song links are currently supplied on Suno, including individual Archive pages. Update links independently of canon. No private recordings are exposed.

## Website-exclusive Arc V hidden folio — The Return Address (20 December 2026)

The creator explicitly approved this original website-only mystery and its publication as unverified testimony. Three independent, browser-local marginal marks are placed on The Unmapped Street, The Second Signature and The Unauthenticated Transmission. Their fragments are FROM / TO / THE SAME NAME. The unlisted, noindex route is `archive/the-return-address/`; it uses a separate progress key and assembly token, leaving the earlier Shoreless Light puzzle intact. These client-side gates are a story puzzle, not security.

The Return Address is an unattested transcription of a purported routing slip, with the same institutional name recorded as origin and destination. Neither field, testimony nor relationship to the released Arc V warning is authenticated. This website-exclusive addition is **not Locked Canon** and does not alter the 15 published recordings, verify a counterpart Court, identify the visitor or the warning's sender, establish travel or reveal material from unreleased Arcs. No private-source text or production material is included.

The creator approved a separate illustrated routing slip on 20 December 2026. The approved image displays the same two unverified Court fields, the circled destination and the handwritten words "Do not correct." It is an illustrative transcription, not an authenticated artefact. The hidden-folio asset allowlist stores it at `public/images/codex/the-return-address.webp` without adding it to the ordinary reference manifest. The hidden folio displays an accessible transcript and permits examination of the full-size image once the artwork is published.

The approved routing slip was staged via the connected Git data API after byte-identity verification by Git blob hash; no manual transfer is needed for this asset. The established artwork intake workflow remains responsible for conversion, placement and removal from the inbox.

## Search visibility and sharing (20 December 2026)

Only public, indexable pages are included in the generated sitemap. Every hidden folio, local reader registry and investigation route retains noindex/nofollow and receives no canonical or social preview metadata. Do not list hidden routes in a public sitemap, robots directive or newcomer navigation; client-side discovery is not a confidentiality boundary. The site adds no tracking cookies or external analytics. Search ownership verification and analytics configuration are separate decisions.
