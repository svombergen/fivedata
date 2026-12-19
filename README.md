# Fivedata portfolio

Astro static site. Run npm ci, npm test, npm run check and npm run build to produce dist/.

## Production deployment

The production site serves the built dist/ directory through the shared Hetzner Caddy proxy. Routing, HTTPS certificates and proxy deployment are managed in [hetzner-infra](https://github.com/svombergen/hetzner-infra). Build and deploy this repository's static site independently. Update the shared infrastructure repository for domain or proxy configuration changes.
