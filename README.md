# PROSPER TECH

Responsive creative technology portfolio for Prosper Emonis, built with React and Vite.

## Run locally

```sh
npm ci
npm run dev
```

Run a production build with `npm run build`.

## Contact form

The contact form uses EmailJS. Local settings belong in `.env.local`; use `.env.example` as a reference. The local environment file is ignored by Git.

## Video portfolio

Portfolio videos are embedded from Google Drive. For visitors to watch them, set each video (or its containing folder) to **Anyone with the link — Viewer**. To hide Drive's download option, disable downloads, printing, and copying in the sharing settings.

## GitHub Pages

Pushing to `main` runs `.github/workflows/deploy.yml` and publishes the site with GitHub Pages. In repository settings, set Pages deployment source to **GitHub Actions**. The project URL will be:

`https://<github-owner>.github.io/prosper-tech-website/`
