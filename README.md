# Dispatch / Relay

A small, fake headline syndication service that exists for one reason: to show what a
CLAUDE.md file is actually worth.

The code is real and runnable. The company is not.

## The exercise

Run the same prompt on two branches and read the difference.

```bash
git clone https://github.com/<OWNER>/dispatch-relay
cd dispatch-relay

git checkout step-0-bare
claude -p "What should I know before making changes to this repo?"

git checkout step-2-five-lines
claude -p "What should I know before making changes to this repo?"
```

Same model, same repo, same question. One branch has a fifteen line `CLAUDE.md` and the
other has nothing.

There are four things about this codebase that a person would know after a few months on
the team and that are genuinely not sitting in the code. On `step-0-bare` Claude gets all
four wrong, confidently. The fifteen lines that fix them are in `CLAUDE.md` on
`step-2-five-lines`, so read that branch second if you would rather not be spoiled.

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
