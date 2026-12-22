# ADR 0001: key architecture decisions

Status: accepted (December 2026)

## Context

A small site is framed, hotlinked or republished under another address, and heavy protection tools slow it down or block search engines.

## Decisions

- **Edge headers first.** They cost nothing and need no script.
- **Crawlers are not blocked.** Search visibility matters more than a weak barrier.
- **No obfuscation.** It hurts performance and accessibility and protects little.

## Consequences

- It does not stop copying of the visible page, its HTML, images or text.
- The guard is removed by anyone who edits the copy; it only catches lazy mirrors.
- Non-browser clients can forge or omit Origin and Referer, so the gate is not authentication.
- Image hotlink protection is a Cloudflare dashboard setting and is not configured by these files.
