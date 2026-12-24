# Botless

**Documents, English · Português · Français:** [Project brief](botless-dec-2026.pdf) · [User manual](docs/botless-manual-dec-2026.pdf) · [Quick guide](docs/botless-quick-guide-dec-2026.pdf)

**A lightweight anti-clone and edge shield standard for static sites: headers, a tiny hostname guard and an origin gate.**

[![CI](https://github.com/lucianodias-eng-suncode/botless/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/lucianodias-eng-suncode/botless/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

> **MVP kit:** [download the zip](https://github.com/lucianodias-eng-suncode/botless/releases/latest/download/botless.zip) · **[User guide](docs/USER-GUIDE.md)**

## Overview

- **Problem:** A small site is framed, hotlinked or republished under another address, and heavy protection tools slow it down or block search engines.
- **Solution:** Three small layers: security headers on the edge, a canonical link with a hostname guard under 450 bytes, and a Cloudflare Worker that refuses browser requests from other origins. No obfuscation, no right-click blocking, no entry CAPTCHA.
- **Evidence:** Tests run the guard in a sandbox, exercise the Worker with allowed and foreign origins and check the headers on a local server.

## Architecture

```mermaid
flowchart LR
  V[visitor] --> E[edge: security headers] --> P[page: canonical + guard]
  P -->|request| W{origin gate}
  W -->|allowed or direct| R[resource]
  W -->|other origin| X[403]
```

## Quick start

Requires Node.js 22 or newer for the preview and tests; a static host such as Cloudflare Pages to publish.

```bash
node serve.mjs
```

## Languages

Demo page in English (default) and French, picked from the browser language, which follows the system. The French text has not been reviewed by a native speaker.

## Tests

```bash
node --test
```

## Limits

- It does not stop copying of the visible page, its HTML, images or text.
- The guard is removed by anyone who edits the copy; it only catches lazy mirrors.
- Non-browser clients can forge or omit Origin and Referer, so the gate is not authentication.
- Image hotlink protection is a Cloudflare dashboard setting and is not configured by these files.

## Verify the download

```bash
gh attestation verify botless.zip --repo lucianodias-eng-suncode/botless
```

## About

SUN CODE .dev Solutions. A free, technological and educational project, open to dialogue: contact@digitalprojects.dev. Provided as is, under the MIT license.

## Mobile check

Android (Chromium engine) and iPhone (WebKit engine), portrait and landscape, run in CI (`mobile.yml`). Engines and screens are emulated: physical phones are not tested.
