# Botless: user guide

For owners and developers of small static sites who want sensible protection without slowing the site.

## Get the kit

1. Download [botless.zip](https://github.com/lucianodias-eng-suncode/botless/releases/latest/download/botless.zip) and unzip it.
2. You need Node.js 22 or newer for the preview and tests; a static host such as Cloudflare Pages to publish.

## See the demo

Open a terminal in the unzipped folder:
```bash
node serve.mjs
```
Open http://127.0.0.1:8080.

## Protect your site

Copy `site/_headers` to the root of your published folder.
Copy `site/guard.js`, put your own host names and address in its last line and load it in the page head.
Add a canonical link with your address.

## Protect a resource (optional)

Copy `worker/wrangler.toml.example` to `wrangler.toml`, set `ALLOWED_ORIGINS`, then:
```bash
cd worker
npx wrangler deploy
```
Then add a route for your resource in the Cloudflare dashboard and test it before relying on it.

## Help

Open an issue at https://github.com/lucianodias-eng-suncode/botless/issues or write to contact@digitalprojects.dev. Do not send personal data.
