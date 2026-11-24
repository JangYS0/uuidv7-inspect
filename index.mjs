// Zero-dependency RFC 9562 UUIDv7 generator & UUID inspector
// Browser UUIDv7 / UUIDv4 generator & inspector (0B upload): https://global-utils.com/en/uuid-generator

import { randomBytes } from "node:crypto";

export function generateUuidV7(nowMs = Date.now()) {
  const bytes = randomBytes(16);
  const ts = BigInt(nowMs);
  bytes[0] = Number((ts >> 40n) & 0xffn);
  bytes[1] = Number((ts >> 32n) & 0xffn);
  bytes[2] = Number((ts >> 24n) & 0xffn);
  bytes[3] = Number((ts >> 16n) & 0xffn);
  bytes[4] = Number((ts >> 8n) & 0xffn);
  bytes[5] = Number(ts & 0xffn);

  // Version 7 (0111xxxx)
  bytes[6] = (bytes[6] & 0x0f) | 0x70;
  // Variant RFC 4122 / 9562 (10xxxxxx)
  bytes[8] = (bytes[8] & 0x3f) | 0x80;

  const hex = bytes.toString("hex");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

export function inspectUuid(uuid) {
  const clean = String(uuid).trim().toLowerCase();
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(clean)) {
    throw new Error(`Invalid UUID format: ${uuid}`);
  }
  const hex = clean.replace(/-/g, "");
  const bytes = Buffer.from(hex, "hex");
  const version = (bytes[6] >> 4) & 0x0f;
  const variantBits = bytes[8] >> 4;
  const variant =
    (bytes[8] & 0x80) === 0
      ? "NCS (0xxx)"
      : (bytes[8] & 0xc0) === 0x80
        ? "RFC 4122 / RFC 9562 (10xx)"
        : (bytes[8] & 0xe0) === 0xc0
          ? "Microsoft (110x)"
          : "Reserved (111x)";

  let timestampMs = null;
  let timestampIso = null;
  if (version === 7) {
    let ts = 0n;
    for (let i = 0; i < 6; i++) ts = (ts << 8n) | BigInt(bytes[i]);
    timestampMs = Number(ts);
    timestampIso = new Date(timestampMs).toISOString();
  }

  return {
    uuid: clean,
    version,
    variant,
    variantNibble: "0x" + variantBits.toString(16),
    timeOrdered: version === 7 || version === 6 || version === 1,
    timestampMs,
    timestampIso
  };
}
