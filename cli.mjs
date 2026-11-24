#!/usr/bin/env node
import { generateUuidV7, inspectUuid } from "./index.mjs";

const args = process.argv.slice(2);
if (args.includes("-h") || args.includes("--help")) {
  console.log("Usage:");
  console.log("  uuidv7-inspect              Generate a new RFC 9562 UUIDv7 and inspect it");
  console.log("  uuidv7-inspect <uuid>...    Decode version, variant, and UUIDv7 timestamp");
  console.log("Browser generator (0B upload): https://global-utils.com/en/uuid-generator");
  process.exit(0);
}

const targets = args.length > 0 ? args : [generateUuidV7()];
for (const u of targets) {
  console.log(JSON.stringify(inspectUuid(u), null, 2));
}
