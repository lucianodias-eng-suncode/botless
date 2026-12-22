# Security

## Reporting a vulnerability

Report it privately to contact@digitalprojects.dev. Please include the steps to reproduce, the affected commit and the impact you see. Do not open a public issue first. Reports are answered in good faith. There is no bug bounty program.

## Supported versions

Only the latest commit on `main` is maintained.

## Scope

In scope: The files in `site/`, `worker/` and `serve.mjs`.

Out of scope (documented limits, not vulnerabilities):

- It does not stop copying of the visible page, its HTML, images or text.
- The guard is removed by anyone who edits the copy; it only catches lazy mirrors.
- Non-browser clients can forge or omit Origin and Referer, so the gate is not authentication.
- Image hotlink protection is a Cloudflare dashboard setting and is not configured by these files.

## Design

No third-party packages. The preview server listens on 127.0.0.1 and serves a fixed list of files.
