---
# HOW TO USE: copy this file into _posts/ and rename it YYYY-MM-DD-short-name.md
# (e.g. _posts/2027-01-15-htb-editorial.md). The date in the filename is the publish date.
# HTB: only publish write-ups for RETIRED machines/challenges.
layout: post
title: "HTB: Box Name"
date: 2027-01-15 12:00:00
description: One sentence on what the box teaches, e.g. "SSRF to internal API, then a sudo misconfiguration".
category: write-ups # keep this - it's what puts the post on the Write-ups page
tags: [htb, oscp-prep] # e.g. htb, portswigger, source-code-review, oswe-prep, ssrf, sqli, xss
toc:
  sidebar: left
---

## Summary

| | |
| --- | --- |
| **Platform** | Hack The Box |
| **Difficulty** | Easy / Medium / Hard |
| **Vulnerability classes** | e.g. SSRF, SQL injection |
| **Key takeaway** | One line on the lesson worth remembering |

## Recon

What I looked at first and what stood out.

## Finding the vulnerability

How I found it - include the requests, responses or code that gave it away.

```http
GET /example HTTP/1.1
Host: target
```

## Exploitation

Step-by-step, with the commands and payloads that worked (and briefly, what didn't and why).

## Root cause and fix

The part that matters most for AppSec:

- **Why it's vulnerable:** the actual flaw in the code or config.
- **The fix:** what the patched version looks like.

```python
# vulnerable

# fixed
```

## Lessons learned

- What I'd check earlier next time
- Anything I'd add to my methodology
