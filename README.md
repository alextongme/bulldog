# Dispatch

Wire ingest for the syndication stack.

Dispatch pulls stories off the partner wire feeds and normalizes them into one record
shape. Everything downstream reads that shape and nothing else.

No dependencies. Node 20 or newer.

## Running it

```bash
node bin/dr.js ingest   # read the sample wire payload, normalize, dedupe
node bin/dr.js check    # counts, feeds seen, rejected rows
npm test
```

`data/wire-sample.json` is a captured batch from the live feeds, so both the CLI and the
tests run with no network.

## Layout

| Path | What's in it |
|---|---|
| `dispatch/` | feed adapters, normalization, dedupe |
| `tests/` | the test suite |
| `data/` | the captured wire batch |
| `bin/dr.js` | the CLI |

## License

MIT.
