# Eastern Voice maintenance page

This repository deploys a Cloudflare Worker that serves an animated, responsive
maintenance page for `easternvoice.co.ke`. Requests receive an HTTP `503`
response while maintenance is in progress.

## Deploy

1. Make sure `easternvoice.co.ke` is an active domain in the Cloudflare account
   you will use to deploy.
2. From this repository, run `npx wrangler deploy` and authenticate with that
   Cloudflare account when prompted.
3. In Cloudflare, confirm the Worker custom domain is active for
   `easternvoice.co.ke`.

The custom-domain route is configured in `wrangler.toml`. If the domain is
managed in another Cloudflare account, update or remove that route before
deploying.
