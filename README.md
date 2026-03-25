# Sacral Sol

Marketing site for Sacral Sol, a biodynamic craniosacral therapy practice in Chandler, Arizona.

## Stack

- Static HTML, CSS, and vanilla JavaScript
- Cloudflare Worker for asset routing and pretty URL handling
- Static assets served from `public/`

## Live site

- Production domain: `https://sacralsol.isolated.tech`
- GitHub repo: `https://github.com/CodyBontecou/sacralsol`

## Project structure

- `index.html` — single-page landing site
- `about.html`, `services.html`, `testimonials.html`, `booking.html`, `contact.html` — redirect stubs to landing-page sections
- `assets/` — source CSS, JS, and images
- `public/` — deployed static asset directory used by Cloudflare Assets
- `worker.js` — Worker entry that routes `/`, pretty URLs, and static files
- `wrangler.toml` — Cloudflare Worker config and production route

## Local development

Preview locally with Wrangler:

```bash
npx wrangler dev
```

Deploy manually:

```bash
npx wrangler deploy
```

## Automatic deployments

This repo includes a GitHub Actions workflow at:

- `.github/workflows/deploy.yml`

Behavior:

- every push to `main` deploys to Cloudflare Workers
- manual deploys are also available via `workflow_dispatch`

### Required GitHub configuration

Set this repository secret in GitHub:

- `CLOUDFLARE_API_TOKEN`

Recommended token access:

- permission to deploy Workers
- permission to update the configured production route/domain

The repository variable below is used by the workflow:

- `CLOUDFLARE_ACCOUNT_ID`

## Content notes

The site now uses a single-page nav experience:

- Home
- About
- Services
- Testimonials
- Book
- Contact

Legacy standalone pages redirect to their matching `index.html#section` anchors so old links continue to work.
