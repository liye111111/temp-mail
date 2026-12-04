---
title: "How to View Email Headers in Gmail, Outlook & Apple Mail"
description: "Copy full email headers from Gmail, Outlook, or Apple Mail, then paste them into an analyzer—or receive a test message in a temporary inbox instead."
slug: how-to-view-email-headers
category: developers
publishedAt: 2026-12-04
updatedAt: 2026-12-04
author: GetOpenInbox
keywords:
  - how to view email headers
  - how to see email headers
  - how to find an email header
  - gmail view headers
  - see email headers in gmail
  - outlook view message headers
draft: false
related:
  - email-header-analyzer
  - analyze-email-headers
  - spf-dkim-dmarc-email-headers
  - spf-dkim-dmarc-checker
  - temporary-email-for-testing
faq:
  - question: How do I view email headers in Gmail?
    answer: Open the message on a computer, click More (⋮) next to Reply, choose Show original, then use Copy to clipboard for the full source including headers.
  - question: How do I view email headers in Outlook?
    answer: In new Outlook or Outlook on the web, open the message, choose More actions → View → View message details, then copy the header text. In classic Outlook for Windows, open the message window and use File → Properties → Internet headers.
  - question: What should I do after I copy the headers?
    answer: Paste them into an email header analyzer to read Authentication-Results and related fields, or send a fresh test message to a temporary inbox if you need receiver-added headers from a live delivery.
  - question: Do email headers prove a message is safe?
    answer: No. Headers provide routing and authentication evidence, but fields can be forged before a trusted receiver, and authenticated accounts can still send harmful content.
---

**Email headers** are the technical metadata that travel with a message: addresses, timestamps, delivery hops, and often SPF, DKIM, and DMARC results. To view them, open the original or message-details view in your client, copy the full header block, then paste it into an [email header analyzer](/tools/email-header-analyzer/)—or receive a test message in a [temporary inbox](/) when you need freshly added receiver headers.

UI labels change by client version. Prefer your provider’s current help article when a menu name differs.

## Why view email headers?

| Goal | What headers help with | Limit |
| --- | --- | --- |
| Check authentication | Read `Authentication-Results` for SPF/DKIM/DMARC outcomes | Pass ≠ safe |
| Compare identities | Compare visible `From` with `Return-Path` / signing domains | Differences can be legitimate |
| Trace delivery | Read `Received` hops for path and delay clues | Earlier hops may be forged |
| Support / QA | Share evidence without forwarding a rewritten message | Redact secrets before sharing |

Internet message format is defined by [RFC 5322](https://www.rfc-editor.org/info/rfc5322/). Authentication results are commonly recorded with [RFC 8601](https://www.rfc-editor.org/info/rfc8601/).

## How to view email headers in Gmail

Official overview: [Gmail Help — Trace an email with its full header](https://support.google.com/mail/answer/29436).

1. Open [Gmail](https://mail.google.com/) on a computer and open the message.
2. Next to **Reply**, click **More** (⋮).
3. Choose **Show original**.
4. Click **Copy to clipboard** (or select and copy the full original text).
5. Paste into the [online email header analyzer](/tools/email-header-analyzer/).

Mobile Gmail apps often omit a full “Show original” path. Use a desktop browser when you need complete headers.

## How to view email headers in Outlook

Official overview: [Microsoft Support — View internet message headers in Outlook](https://support.microsoft.com/en-us/outlook/view-internet-message-headers-in-outlook).

### New Outlook or Outlook on the web

1. Open the message in Outlook / Outlook on the web.
2. Click **More actions** (⋯).
3. Choose **View** → **View message details**.
4. Select and copy the header text from the message-details pane.
5. Paste into the [email header analyzer](/tools/email-header-analyzer/).

### Classic Outlook for Windows

1. Double-click the message so it opens in its own window.
2. Choose **File** → **Properties**.
3. Copy everything in the **Internet headers** box.
4. Paste into the analyzer.

Outlook mobile apps generally do not expose full internet headers. Use the web or desktop client instead.

## How to view email headers in Apple Mail

1. Open the message in Apple Mail on macOS.
2. Choose **View** → **Message** → **All Headers** (wording can vary by macOS version), or use **Message** → **Show Raw Source / View Source** when available.
3. Copy the header block (from the first field through the blank line before the body).
4. Paste into the [email header analyzer](/tools/email-header-analyzer/).

If your Mail build hides raw source, forward the message as an attachment to yourself and open the `.eml` in a text editor, or use another client that shows originals.

## After you copy headers: paste vs receive

| Method | Best when | Notes |
| --- | --- | --- |
| **Paste headers** | The message already sits in Gmail, Outlook, or another mailbox | Paste analysis on GetOpenInbox runs in your browser and does not upload headers by default |
| **Temporary inbox** | You control the send and want receiver-added `Authentication-Results` / `Received` from a live path | Create a [temporary inbox](/), send the test message, then open the auth/raw views. Sessions last about **30 minutes** |

Paste is usually enough for “how do I see where this email came from?” questions. Use the inbox path when QA needs proof from an actual delivery into GetOpenInbox.

Next reading: [analyze email headers step by step](/developers/analyze-email-headers/) and [how to read SPF, DKIM, and DMARC results](/developers/spf-dkim-dmarc-email-headers/). For published DNS records (not pasted header results), use the [SPF/DKIM/DMARC checker](/tools/spf-dkim-dmarc-checker/).

## What headers cannot prove

- That a message is safe, legitimate, or free of phishing.
- That the visible display name is trustworthy.
- That every hop before a trusted receiving system is authentic.
- That your mail will land in Gmail or Outlook inboxes for other recipients.

Treat header review as evidence gathering. For suspicious messages, follow guidance such as [CISA Secure Our World](https://www.cisa.gov/secure-our-world) and your organization’s incident process—do not open risky attachments just to investigate.

## Quick checklist

1. Prefer **Show original** / **message details** over a normal forward (forwarding rewrites headers).
2. Copy the **full** header block, not only `From` / `Subject`.
3. Paste into the [header analyzer](/tools/email-header-analyzer/) or inspect a message received in a [temporary inbox](/).
4. Read authentication outcomes with context—pass is a technical signal, not a safety verdict.
5. Avoid pasting messages that contain secrets; use non-sensitive samples when possible.

## References

- [Gmail Help: Trace an email with its full header](https://support.google.com/mail/answer/29436)
- [Microsoft Support: View internet message headers in Outlook](https://support.microsoft.com/en-us/outlook/view-internet-message-headers-in-outlook)
- [RFC 5322: Internet Message Format](https://www.rfc-editor.org/info/rfc5322/)
- [RFC 8601: Authentication-Results](https://www.rfc-editor.org/info/rfc8601/)
- [CISA Secure Our World](https://www.cisa.gov/secure-our-world)
