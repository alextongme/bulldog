# Dispatch / Relay

Headline ingest and partner syndication.

**Dispatch** pulls stories off the partner wire feeds and normalizes them into one record
shape. **Relay** renders those records and projects them down to whatever integration
version a partner is on.

No dependencies. Node 20 or newer.

## Running it

```bash
node bin/dr.js ingest                  # read the sample wire payload, normalize, dedupe
node bin/dr.js syndicate ledger-group  # render for one partner
node bin/dr.js check                   # counts, feeds seen, rejected rows
npm test
```

`data/wire-sample.json` is a captured batch from the three live feeds, so both the CLI and
the tests run with no network.

## Layout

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

MIT.
