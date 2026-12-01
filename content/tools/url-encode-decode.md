---
title: "URL Encode & Decode Online — Browser Local"
description: "Percent-encode or decode URL components in your browser with encodeURIComponent. Text stays local on GetOpenInbox."
slug: url-encode-decode
category: tools
publishedAt: 2026-12-01
updatedAt: 2026-12-01
author: GetOpenInbox
keywords:
  - url encode
  - url decode
  - percent encoding
  - encodeuricomponent
  - query string encode
draft: false
related:
  - base64-encode-decode
  - json-formatter
  - jwt-decoder
  - unix-timestamp-converter
faq:
  - question: Which encoding rules does this tool use?
    answer: Encode uses the browser encodeURIComponent function. Decode uses decodeURIComponent and also treats + as a space for common form encodings.
  - question: Is my text uploaded?
    answer: No. Encoding and decoding run in your browser. GetOpenInbox does not receive the text you paste here.
  - question: Should I encode a full URL or only a component?
    answer: Prefer encoding individual query values or path segments. Encoding an entire URL including https:// can break reserved characters you still need.
---

Use this **URL encode and decode** helper to apply **percent-encoding** with the browser’s `encodeURIComponent` / `decodeURIComponent` APIs. Processing stays on your device.

## How to use it

1. Paste a string or percent-encoded value above.
2. Choose **Encode** or **Decode**.
3. Copy the result into a query string, redirect, or test harness.

## Tips

- Encode **components** (parameter values), not always the entire URL.
- Incomplete `%` sequences cause decode errors—fix them before retrying.
- For binary-safe blobs, use [Base64](/tools/base64-encode-decode/) instead of stuffing raw bytes into a query string.

## Limits

- This page does not validate that a string is a legal absolute URL.
- Internationalized domain names (IDNA / Punycode) are out of scope here.
- Privacy: your input is not uploaded; treat sensitive tokens carefully even in local tools.
