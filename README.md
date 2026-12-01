# uuidv7-inspect

[![CI](https://github.com/JangYS0/uuidv7-inspect/actions/workflows/ci.yml/badge.svg)](https://github.com/JangYS0/uuidv7-inspect/actions/workflows/ci.yml) ![Node >=18](https://img.shields.io/badge/node-%3E%3D18-339933?style=flat-square) ![Zero Dependencies](https://img.shields.io/badge/dependencies-0-0f172a?style=flat-square) ![License: MIT](https://img.shields.io/badge/license-MIT-blue?style=flat-square)

Zero-dependency Node.js (`>=18`) CLI and ES module to generate **RFC 9562 UUIDv7** identifiers and decode version, variant, and embedded 48-bit Unix millisecond timestamps.

## Quick Start

```bash
# Generate and inspect a fresh UUIDv7
node cli.mjs

# Inspect an existing UUIDv7 / UUIDv4
node cli.mjs 019a1234-5678-7abc-8def-0123456789ab

# Run built-in tests
npm test
```

## Interactive Browser Tools (0B Upload)

- **UUIDv7 / UUIDv4 Generator & Inspector:** https://global-utils.com/en/uuid-generator
- **Unix Timestamp Converter:** https://global-utils.com/en/timestamp-converter
- **UUIDv7 & Snowflake High-Throughput ID Suite:** https://global-utils.com/en/assets/uuidv7-snowflake-high-throughput-id-suite

## License

MIT
