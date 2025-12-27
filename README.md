# FounderBooster Port-First Demo

This demo shows Manual Mode (port-first): expose an already-running local app without Docker.
You provide the port, and FounderBooster connects your live local service to a public domain.

## Prerequisites

- FounderBooster installed
- `CLOUDFLARE_API_TOKEN` set in your environment
- A domain on Cloudflare
- Node.js 18+

## Run locally

```bash
./scripts/run-local.sh
```

Confirm the local endpoints:

- http://localhost:3000
- http://localhost:3000/health
- http://localhost:3000/api/hello

## Expose publicly with FounderBooster (Manual Mode)

```bash
fb bootstrap --domain yourdomain.com --env prod --site-port 3000
```

## Expected result

- https://yourdomain.com -> http://localhost:3000

## Stop / cleanup

```bash
fb app down --purge port-first-demo/prod
```

`--purge` removes local FB state only; Cloudflare DNS/tunnel are left unchanged.

## What this is / is not

- Not hosting
- Not a website builder
- Your app continues running locally
