---
title: "Unix Timestamp Converter — Seconds, Milliseconds & ISO"
description: "Convert Unix timestamps to UTC/local dates and back in your browser. Values stay local on GetOpenInbox."
slug: unix-timestamp-converter
category: tools
publishedAt: 2026-12-01
updatedAt: 2026-12-01
author: GetOpenInbox
keywords:
  - unix timestamp converter
  - epoch converter
  - timestamp to date
  - unix time
  - epoch to datetime
draft: false
related:
  - jwt-decoder
  - json-formatter
  - uuid-generator
  - url-encode-decode
faq:
  - question: Does the tool accept seconds or milliseconds?
    answer: Both. Values with absolute magnitude of 1e12 or higher are treated as milliseconds; smaller values are treated as seconds.
  - question: Is my input uploaded?
    answer: No. Conversion runs in your browser using the local clock and JavaScript Date APIs.
  - question: Which timezone is shown?
    answer: Results include UTC / ISO-8601 and your browser’s local timezone string so you can compare both.
---

Convert **Unix time** (epoch seconds or milliseconds) to human-readable dates—and the reverse—**entirely in your browser**. Values are not uploaded to GetOpenInbox.

## How to use it

1. Enter a numeric timestamp or an ISO / parseable datetime string.
2. Choose **Unix → date** or **Date → Unix**, or **Use current time**.
3. Read seconds, milliseconds, ISO-8601, UTC, and local representations.

## Common uses

- Debugging API payloads that store `created_at` as epoch seconds.
- Checking JWT `exp` / `iat` values alongside the [JWT decoder](/tools/jwt-decoder/).
- Aligning logs across UTC servers and a local laptop clock.

## Limits

- Parsing depends on the browser `Date` implementation for free-form strings.
- Leap seconds are not modeled beyond what `Date` provides.
- This is a convenience converter, not a scheduling or calendar product.
