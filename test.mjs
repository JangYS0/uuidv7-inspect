import test from "node:test";
import assert from "node:assert/strict";
import { generateUuidV7, inspectUuid } from "./index.mjs";

test("generates RFC 9562 UUIDv7 and round-trips exact millisecond timestamp", () => {
  const fixedMs = 1795400000123;
  const id = generateUuidV7(fixedMs);
  const info = inspectUuid(id);
  assert.equal(info.version, 7);
  assert.equal(info.variant, "RFC 4122 / RFC 9562 (10xx)");
  assert.equal(info.timestampMs, fixedMs);
  assert.equal(info.timestampIso, new Date(fixedMs).toISOString());
});

test("detects UUIDv4 as non-time-ordered", () => {
  const info = inspectUuid("550e8400-e29b-41d4-a716-446655440000");
  assert.equal(info.version, 4);
  assert.equal(info.timeOrdered, false);
  assert.equal(info.timestampMs, null);
});
