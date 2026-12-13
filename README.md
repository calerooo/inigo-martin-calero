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

- **Home (`/`)**: Hero positioning & proof, **Work Experience** (Google, Clivi, LvlUp Ventures), **Things I've Built** (Silicon Valley hackathons + chronological side quests with full text and no links), **Latest posts**, and **Let's Connect** (email, X, and LinkedIn).
- **Navigation**: `blog` (`/blog`), `work` (`/work`), `built` (`/projects`, archive of side quests under **Things I've Built**).
- **Social / SEO**: Default Open Graph & Twitter card image at `public/og.png`, monochrome `I` monogram favicons (`public/favicon-light.svg`, `public/favicon-dark.svg`).

## Placeholders still pending

- **Blog posts**: `src/content/blog/` currently contains three Lorem Ipsum placeholder posts with placeholder dates in Nov–Dec 2026. Replace them with real writing before publishing.
