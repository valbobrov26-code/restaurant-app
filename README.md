# Tantuni

Astro and TypeScript site configured for Cloudflare Workers.

```sh
bun install
bun run dev
bun run check
bun run build
bun run deploy
```

Deployment requires an authenticated Wrangler session. The original local file-based analytics is not included in this static build and requires persistent storage to run on Cloudflare.
