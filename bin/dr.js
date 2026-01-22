#!/usr/bin/env node
import { ingest } from '../dispatch/index.js';
import { SCHEMA_VERSION } from '../dispatch/schema.js';
import { syndicate, PARTNERS } from '../relay/index.js';

const [command = 'help', ...rest] = process.argv.slice(2);

function printIngest() {
  const { records, rejected } = ingest();
  console.log(`schema v${SCHEMA_VERSION}: ${records.length} records, ${rejected.length} rejected`);
  for (const record of records) {
    console.log(`  ${record.sourceId.padEnd(16)} ${record.feed.padEnd(14)} ${record.headline}`);
  }
  for (const item of rejected) {
    console.log(`  rejected ${item.sourceId}: ${item.reason}`);
  }
}

function printSyndicate(partnerId) {
  if (!PARTNERS[partnerId]) {
    console.error(`unknown partner: ${partnerId}`);
    console.error(`known partners: ${Object.keys(PARTNERS).join(', ')}`);
    process.exit(1);
  }
  const { records } = ingest();
  console.log(JSON.stringify(syndicate(records, partnerId), null, 2));
}

function printCheck() {
  const { records, rejected } = ingest();
  const feeds = new Set(records.map((record) => record.feed));
  console.log(`records      ${records.length}`);
  console.log(`rejected     ${rejected.length}`);
  console.log(`feeds seen   ${[...feeds].sort().join(', ')}`);
  console.log(`schema       v${SCHEMA_VERSION}`);
  if (rejected.length) process.exitCode = 1;
}

switch (command) {
  case 'ingest':
    printIngest();
    break;
  case 'syndicate':
    printSyndicate(rest[0] ?? 'ledger-group');
    break;
  case 'check':
    printCheck();
    break;
  default:
    console.log('usage: dr <ingest|syndicate [partner]|check>');
    console.log(`partners: ${Object.keys(PARTNERS).join(', ')}`);
}
