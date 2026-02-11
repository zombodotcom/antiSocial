# Delete My Socials

A mobile-first page that helps you leave social media by linking to **official** deletion, data export, and (where available) app-revocation flows. No account automation—only guidance and links.

- **No credentials collected.** Never enter passwords here; all actions happen on the platform’s own site.
- **No tracking.** Progress (Done checkboxes, notes) is stored only in your browser (localStorage).
- **Official links only.** We point to each platform’s help/settings pages, not third-party guides.

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown (e.g. http://localhost:5173). To build for production:

```bash
npm run build
```

Static output is in `dist/`. Deploy to Netlify by connecting your repo (the `netlify.toml` is already configured), or run `netlify deploy` from the CLI.

## What’s in the app

- **8 platforms:** Instagram, Facebook, X (Twitter), TikTok, Snapchat, LinkedIn, Reddit, Google (YouTube).
- **Per platform:** timing notes, “Download my data,” “Revoke connected apps” (where applicable), “Deactivate / Delete,” a Done checkbox, and notes (stored only on your device).
- **Preferences:** remind-to-export banner, show/hide revoke-app steps.
- **Disclaimer** and a link to [The Opt Out Project](https://www.optoutproject.net/social-media-1/) for the full process (plan, remove ties, then delete).

## Implementation details

See [IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md) for phased build, platform links, legal disclaimers, and research notes.
