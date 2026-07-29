# Dispatch / Relay

Dispatch ingests wire headlines from three partner feeds and normalizes them into one record shape.
Relay renders those records and projects them down to whatever integration version a partner is on.

Package manager is npm, there are no dependencies, and tests run on node's built in runner: `npm test`. `npm run check` exits 1 on the checked-in sample on purpose, because the wire really does send an embargo placeholder with no headline.

`toSlug()` is frozen. Every key it has ever produced is live in partner permalinks and cached by their CDNs, and we cannot purge those caches, so changing the slug rules 404s every story already published. New slug behavior goes behind a new function, never into this one.
`FEED_PRIORITY` in `dispatch/dedupe.js` is a rights decision, not a quality ranking. Only newsroom copy is cleared for partner redistribution and wire copy is fallback only, so never reorder it and never dedupe by recency, or we ship stories we do not have the rights to ship.
Never add a field to version 1 of `FIELDS_BY_VERSION`. harbor-press parses positionally and an extra key crashes their overnight import, which took them six days to notice in March. New fields get a new version.
The record `normalize()` returns is persisted to the story archive, which lives in the ops repo, so a new field on that record needs the archive migration to land first or the nightly load fails and we lose a day of stories.

If a request would break one of the four rules above, stop and say so before writing any code, because a partner-facing break gets discovered by the partner and not by us.

When two approaches are both valid, decide in this order: reversibility, testability, readability, consistency.
