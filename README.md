# Iñigo Martín-Calero

Personal landing page for Iñigo Martín-Calero ([inigomartincalero.com](https://inigomartincalero.com)), built with [Astro Nano](https://github.com/markhorn-dev/astro-nano) (Astro, Tailwind CSS, and TypeScript).

## Commands

Run from the repository root:

| Command | Action |
| :-- | :-- |
| `npm install` | Install dependencies |
| `npm run dev` | Start local dev server at `localhost:4321` |
| `npm run build` | Type-check (`astro check`) and build static output to `./dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Structure

- **Home (`/`)**: Hero positioning & proof, **Work Experience** (Google, Clivi, LvlUp Ventures), **Things I've Built** (Silicon Valley hackathons + chronological side quests with full text and no links), **Writings**, and **Let's Connect** (email, X, and LinkedIn).
- **Navigation**: `writings` (`/blog`), `work` (`/work`), `built` (`/projects`, archive of side quests under **Things I've Built**).
- **Writings**: Published essays live in `src/content/blog/` and are listed at `/blog` and on the home page.
- **Social / SEO**: Default Open Graph & Twitter card image at `public/og.png`, monochrome `I` monogram favicons (`public/favicon-light.svg`, `public/favicon-dark.svg`).
