---
title: "SPF, DKIM & DMARC Checker — Plus MX Lookup"
description: "Check a domain’s SPF, DKIM, DMARC, and MX DNS records in your browser. Configuration signals only—not a message safety verdict."
slug: spf-dkim-dmarc-checker
category: tools
publishedAt: 2026-12-01
updatedAt: 2026-12-01
author: GetOpenInbox
keywords:
  - spf checker
  - dkim checker
  - dmarc checker
  - mx lookup
  - email authentication checker
draft: false
related:
  - email-header-analyzer
  - spf-dkim-dmarc-email-headers
  - analyze-email-headers
  - temporary-email-for-testing
faq:
  - question: What does this SPF / DKIM / DMARC checker verify?
    answer: It looks up public DNS records for MX, SPF (TXT), DMARC (_dmarc TXT), and DKIM (selector._domainkey TXT). It explains published configuration; it does not re-authenticate a specific email message.
  - question: Is a valid SPF or DMARC record proof that email is safe?
    answer: No. DNS authentication records authorize or describe sending policy. They do not prove message content is harmless or that a brand can be trusted.
  - question: Why do I need a DKIM selector?
    answer: DKIM public keys are published at selector._domainkey.domain. If you leave the selector blank, the tool tries common selectors. For a specific key, copy the s= value from a DKIM-Signature header.
  - question: Where do the DNS lookups go?
    answer: Lookups run in your browser through Cloudflare DNS-over-HTTPS. The domain you check is visible to that resolver. GetOpenInbox does not store your query history.
  - question: How is this different from the email header analyzer?
    answer: This tool checks domain DNS records. The header analyzer reads Authentication-Results and routing from a pasted or received message—what a receiver reported for one delivery.
---

Use this **SPF, DKIM, and DMARC checker** to inspect the **DNS records** a sending domain publishes—plus **MX** so you can see where mail is supposed to be received. Lookups run in your browser via DNS-over-HTTPS. Published records are **configuration signals only**: they do not prove that any message is safe, and they are not a substitute for [Authentication-Results on a real delivery](/tools/email-header-analyzer/).

## What to enter

1. Enter an apex or mail domain (for example `example.com`). Email addresses are accepted; only the domain part is checked.
2. Optionally enter a DKIM selector (the `s=` value from a `DKIM-Signature`). Leave it blank to try common selectors.
3. Select **Check records**.

## What the report shows

| Check | DNS name | Why it matters |
| --- | --- | --- |
| MX | `example.com` MX | Shows receiving mail exchangers and priority |
| SPF | TXT starting with `v=spf1` | Lists authorized senders for the envelope domain ([RFC 7208](https://www.rfc-editor.org/info/rfc7208/)) |
| DKIM | `selector._domainkey.example.com` TXT | Publishes the public key used to verify signatures ([RFC 6376](https://www.rfc-editor.org/info/rfc6376/)) |
| DMARC | `_dmarc.example.com` TXT (`v=DMARC1`) | Policy and alignment rules for the visible From domain ([RFC 9989](https://www.rfc-editor.org/info/rfc9989/)) |

The SPF section also counts **lookup-costing mechanisms** (`include`, `a`, `mx`, `ptr`, `exists`, `redirect`) on the published record. Receivers stop after **10 DNS-causing lookups** during SPF evaluation; this tool does not fully recurse every nested include.

## How to use the results

- **Missing SPF or DMARC** on a domain that sends mail usually means receivers have weaker policy signals—or you checked the wrong domain (brand vs. mail subdomain).
- **DKIM not found** often means the selector is wrong. Copy `s=` from a real message, then re-check.
- **DMARC `p=none`** is monitoring mode; `quarantine` / `reject` are stronger policies but still do not guarantee inbox placement.
- After DNS looks healthy, send a test message to a [temporary inbox](/) or [paste headers](/tools/email-header-analyzer/) to see how a receiver scored that delivery.

## Limits (read before trusting a green result)

- This checker does **not** simulate a full SMTP transaction or spam filter.
- It does **not** prove phishing is impossible; compromised but authenticated accounts still send harmful mail.
- Nested SPF includes are summarized at the top level; deep trees need operator review.
- Blacklists, BIMI, MTA-STS, and TLS-RPT are out of scope for this page.

For interpretation of pass/fail on received mail, read [How to Read SPF, DKIM, and DMARC Results](/developers/spf-dkim-dmarc-email-headers/) and the [step-by-step header guide](/developers/analyze-email-headers/).
