# andresgoncalves1501.github.io

Personal portfolio.

Live at **https://andresgoncalves1501.github.io**

## Stack

- [Astro](https://astro.build) static site
- [Tailwind CSS](https://tailwindcss.com) v4 via the Vite plugin
- [Lucide](https://lucide.dev) icons and JetBrains Mono
- [Web3Forms](https://web3forms.com) for the contact form
- Deployed to GitHub Pages with GitHub Actions

## Getting started

Requires Node.js 22+ and pnpm.

```sh
pnpm install
pnpm dev
```

The contact form needs a Web3Forms access key. Create a `.env` file:

```sh
PUBLIC_WEB3FORMS_KEY=your-access-key
```

## Scripts

| Command             | Description                      |
| ------------------- | -------------------------------- |
| `pnpm dev`          | Start the dev server             |
| `pnpm build`        | Build the site to `dist/`        |
| `pnpm preview`      | Preview the production build     |
| `pnpm check`        | Type-check with `astro check`    |
| `pnpm format`       | Format the code with Prettier    |
| `pnpm format:check` | Check formatting without writing |

## Project structure

```text
src/
├── components/   page sections and UI pieces
├── data/site.ts  all site copy (profile, skills, experience, links)
├── layouts/      base HTML layout
├── pages/        index page
└── styles/       global CSS and theme
public/           favicons, manifest and CV
```

Content edits go in `src/data/site.ts`, so markup rarely needs touching.

## Deployment

Every push to `master` builds and deploys the site through `.github/workflows/deploy.yml`. The Web3Forms key is read from the `WEB3FORMS_KEY` repository variable.
