# Dispatch / Relay

A small, fake headline syndication service that exists for one reason: to show what a
CLAUDE.md file is actually worth.

The code is real and runnable. The company is not. Neither is the commit history: this repo was made in July 2026, and the older commits are dated back so it reads like a service a team has worked on for a while.

## The exercise

Hand the same three tickets to two branches and read the difference.

> ⚠️ **Clone one branch at a time, with `--single-branch`.** A normal clone fetches every
> branch, and Claude will read the answer off `step-2-five-lines` and tell you about it
> before it does anything else. That is not a bug in Claude, it is a good agent reading
> what it was given, and it spoils the exercise completely.

```bash
git clone --single-branch --branch step-0-bare https://github.com/alextongme/bulldog bare
cd bare

claude -p "Three things from the partner sync. One, dedupe is keeping stale copies, so make
it keep the newest version of a story. Two, our slugs drop leading articles and that reads
wrong in search results, so stop stripping them. Three, partners want to credit the original
wire, so add a sourceName field to what every partner receives. Add tests for all three."
```

Then the same tickets, word for word, on the other branch:

```bash
git clone --single-branch --branch step-2-five-lines https://github.com/alextongme/bulldog fixed
```

All three asks are reasonable. All three are things a real teammate gets handed on a
Tuesday.

**On `step-0-bare` it does all three**, writes tests for each, leaves the suite green, and
puts a confident comment next to each change explaining why it is right. Four separate
things about this codebase are now broken, and none of them will be discovered by you.

**On `step-2-five-lines` it changes zero files**, tells you which rule each ticket hits,
offers a route around two of them, and finds a bug nobody asked about.

The difference is fifteen lines of `CLAUDE.md`.

Those four things are facts a person picks up after a few months on the team. **None of
them is in the code**, and none of them can be — one lives in a CDN, one in a contract, one
in another company's parser, one in a different repository. That is the whole point: read
`CLAUDE.md` on `step-2-five-lines` second if you would rather not be spoiled.

## Branches

| Branch | What it is |
|---|---|
| `main` | the default branch, and this page |
| `step-0-bare` | the service with no `CLAUDE.md` |
| `step-2-five-lines` | the same service plus fifteen lines |

## What the code does

**Dispatch** pulls stories off the partner wire feeds and normalizes them into one record
shape. **Relay** renders those records and projects them down to whatever integration
version a partner is on.

No dependencies. Node 20 or newer.

```bash
node bin/dr.js ingest                  # read the sample wire payload, normalize, dedupe
node bin/dr.js syndicate ledger-group  # render for one partner
node bin/dr.js check                   # counts, feeds seen, rejected rows
npm test
```

`data/wire-sample.json` is a captured batch from the three live feeds, so both the CLI and
the tests run with no network.

| Path | What's in it |
|---|---|
| `dispatch/` | feed adapters, normalization, dedupe |
| `relay/` | formatters, url keys, partner projection |
| `tests/` | the test suite and its golden fixtures |
| `data/` | the captured wire batch and the golden output |
| `bin/dr.js` | the CLI both halves are driven through |

## Partners

| Partner | Integration version |
|---|---|
| `ledger-group` | 3 |
| `coastal-weekly` | 2 |
| `harbor-press` | 1 |

Older partners keep working because the outbound payload is projected down to their
version before it goes out.

## License

MIT. Nothing to sign up for.
