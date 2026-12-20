# Approved Codex artwork inbox

Upload **only approved, public-safe** artwork here. Do not place unreleased album illustrations, private documents or artwork requiring additional permissions in the public website repository.

Use the **exact Codex record slug** as the filename. Examples:

- `meridian-asteris.webp` — Meridian / Asteris
- `the-seeker.png` — The Seeker
- `aurex-valen.jpg` — Aurex Valen
- `the-celestial-engine.webp` — Celestial Engine
- `hall-of-architects.png` — Hall of Architects
- `the-fractures.png` — The Fractures

On GitHub, navigate to this folder and use **Add file → Upload files**. Committing the file to `main` starts **Publish approved Codex artwork** automatically. The workflow:

1. Checks that the slug belongs to an existing Codex reference record;
2. Converts the image to a resized, compressed WebP with stripped metadata;
3. Writes it to `public/images/codex/<slug>.webp`;
4. Updates `src/data/codex-artworks.json` so the reference page automatically displays it;
5. Removes the original from this inbox and commits the changes; the usual Pages deployment then publishes the result.

No changes to source code are required when replacing the same subject's portrait later: simply upload a new file with the same slug. While the action runs, the existing image stays available. The original Git history retains uploaded source files even after removal; never add confidential files.

**If a workflow fails:** check the Actions tab for the validation message. The input image will remain in the inbox so it can be fixed. For manual runs: Actions → Publish approved Codex artwork → Run workflow.

This is an upload-and-publish pipeline, not image generation. ChatGPT can prepare an optimised image file for a human upload. Where supported by the connected Git data API, a creator-approved binary may also be staged directly after verifying its Git blob hash; the exact same approval and automated intake checks apply. 

## First Circle Chronicle — new pages (11 November 2026)

The following released reference pages have deliberately blank illustration slots. Once each artwork is approved, upload a PNG, JPEG or WebP image whose **filename stem exactly matches its Codex slug**:

- `seren-vale.webp`
- `cael-ordan.webp`
- `elara-vey.webp`
- `tavian-rho.webp`
- `ilyra-sen.webp`
- `first-circle-first-world.webp`
- `first-circle-second-world.webp`
- `the-original-first-circle.webp`
- `first-circle-adaptation.webp`

The original First Circle worlds are canonically **unnamed**, and the first twelve do not establish a confirmed architectural design or later Court institutional lineage. Illustrations must respect those unknowns. The artwork pipeline recognises all nine slugs and will replace each typographic placeholder with the creator-approved image.

## Arc V — Resonance (20 December 2026)

Upload only individually approved illustrations for these public reference records:

- `the-unknown-visitor.webp`
- `the-unmapped-street.webp`
- `north-observation-annex.webp`
- `the-shifting-corridor.webp`
- `residual-theory.webp`
- `the-second-signature.webp`
- `the-unauthenticated-transmission.webp`

Do not reveal the visitor's unidentified origin, the sender of the transmission or any unreleased narrative. The images are interpretive, not new canon.

## Website-only hidden folios

Approved artefact illustrations for the two hidden folios use the exact slugs `the-unindexed-record.webp` and `the-return-address.webp`. The processor writes them to `public/images/codex/` without adding either to the public Codex artwork manifest. Their artwork is an interpretation of unverified testimony, not a verified document or new locked lore.
