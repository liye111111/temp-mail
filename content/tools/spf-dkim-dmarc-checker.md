---
title: "SPF Checker, DKIM & DMARC Checker — Free MX Lookup"
description: "Free SPF checker, DKIM checker, and DMARC checker with MX lookup in your browser. DNS configuration signals only—not a message safety verdict."
slug: spf-dkim-dmarc-checker
category: tools
publishedAt: 2026-12-01
updatedAt: 2026-12-02
author: GetOpenInbox
keywords:
  - spf checker
  - dkim checker
  - dmarc checker
  - mx lookup
  - spf record checker
  - dmarc lookup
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
  - question: How do I check if DMARC is enabled for a domain?
    answer: Enter the domain and run the check. A published _dmarc TXT starting with v=DMARC1 means a DMARC policy exists. Read the p= tag (none, quarantine, or reject) to see the policy mode—presence is not the same as inbox placement.
  - question: Is a valid SPF or DMARC record proof that email is safe?
    answer: No. DNS authentication records authorize or describe sending policy. They do not prove message content is harmless or that a brand can be trusted.
  - question: Why do I need a DKIM selector?
    answer: DKIM public keys are published at selector._domainkey.domain. If you leave the selector blank, the tool tries common selectors. For a specific key, copy the s= value from a DKIM-Signature header.
  - question: Where do the DNS lookups go?
    answer: Lookups run in your browser through Cloudflare DNS-over-HTTPS. The domain you check is visible to that resolver. GetOpenInbox does not store your query history.
  - question: How is this different from the email header analyzer?
    answer: This tool checks domain DNS records. The header analyzer reads Authentication-Results and routing from a pasted or received message—what a receiver reported for one delivery.
---

Use this free **SPF checker**, **DKIM checker**, and **DMARC checker**—with **MX lookup**—to inspect the **DNS records** a mail domain publishes. Lookups run in your browser via DNS-over-HTTPS. Published records are **configuration signals only**: they do not prove that any message is safe, and they are not a substitute for [Authentication-Results on a real delivery](/tools/email-header-analyzer/).

## How to check SPF, DKIM, DMARC, and MX

1. Enter an apex or mail domain (for example `example.com`). Email addresses are accepted; only the domain part is checked.
2. Optionally enter a DKIM selector (the `s=` value from a `DKIM-Signature`). Leave it blank to try common selectors such as `default`, `selector1`, or `google`.
3. Select **Check records**.
4. Review MX (where mail should be received), SPF (`v=spf1`), DKIM (`selector._domainkey`), and DMARC (`_dmarc` / `v=DMARC1`).
5. If DNS looks healthy, send a low-risk test message to a [temporary inbox](/) or [paste headers](/tools/email-header-analyzer/) to see how a receiver scored that delivery.

## What the report shows

| Check | DNS name | Why it matters |
| --- | --- | --- |
| MX lookup | `example.com` MX | Shows receiving mail exchangers and priority |
| SPF checker | TXT starting with `v=spf1` | Lists authorized senders for the envelope domain ([RFC 7208](https://www.rfc-editor.org/info/rfc7208/)) |
| DKIM checker | `selector._domainkey.example.com` TXT | Publishes the public key used to verify signatures ([RFC 6376](https://www.rfc-editor.org/info/rfc6376/)) |
| DMARC checker | `_dmarc.example.com` TXT (`v=DMARC1`) | Policy and alignment rules for the visible From domain ([RFC 9989](https://www.rfc-editor.org/info/rfc9989/)) |

The SPF section also counts **lookup-costing mechanisms** (`include`, `a`, `mx`, `ptr`, `exists`, `redirect`) on the published record. Receivers stop after **10 DNS-causing lookups** during SPF evaluation; this tool does not fully recurse every nested include.

## How to use the results

- **Missing SPF or DMARC** on a domain that sends mail usually means receivers have weaker policy signals—or you checked the wrong domain (brand vs. mail subdomain).
- **DKIM not found** often means the selector is wrong. Copy `s=` from a real message, then re-check.
- **DMARC present with `p=none`** means the policy is published in monitoring mode; `quarantine` / `reject` are stronger policies but still do not guarantee inbox placement.
- **MX missing or unexpected** can explain bounce or misrouting before authentication even runs.
- After DNS looks healthy, confirm a real delivery with the [email header analyzer](/tools/email-header-analyzer/) (paste or receive).

## DNS check vs header analysis

| Question | Use this checker | Use the header analyzer |
| --- | --- | --- |
| What did the domain publish? | Yes — MX / SPF / DKIM / DMARC TXT | No |
| What did one receiver report for a message? | No | Yes — `Authentication-Results` and routing |
| Do I need to paste private headers? | No | Yes (or receive a test mail) |

Start here when you are configuring or auditing a sending domain. Switch to headers when a specific message failed, landed in spam, or looks spoofed.

## Limits (read before trusting a green result)

- This checker does **not** simulate a full SMTP transaction or spam filter.
- It does **not** prove phishing is impossible; compromised but authenticated accounts still send harmful mail.
- Nested SPF includes are summarized at the top level; deep trees need operator review.
- Blacklists, BIMI, MTA-STS, and TLS-RPT are out of scope for this page.
- It is not a full MXToolbox-style suite; focus is authentication DNS plus basic MX.

For interpretation of pass/fail on received mail, read [How to Read SPF, DKIM, and DMARC Results](/developers/spf-dkim-dmarc-email-headers/) and the [step-by-step header guide](/developers/analyze-email-headers/).
