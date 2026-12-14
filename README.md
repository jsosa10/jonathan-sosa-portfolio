# jonathansosa.dev

The source of my portfolio: a home page, six case studies and an
interactive report. Built with Next.js and TypeScript, styled with Tailwind
CSS, deployed on Vercel.

Live site: https://jonathansosa.dev

## What is in it

- **Case studies** for data analysis and client builds, one page each,
  rendered from `content/work.ts`.
- **An interactive report** at `/reports/yard-performance`. Five questions
  about a parts yard, recalculated in the browser whenever a control
  changes. It runs on fictional data: sales and customers from a seeded
  sample dataset, and a shelf count written by
  `scripts/make-stock-sample.mjs` with a fixed seed.
- **Charts as plain HTML tables** with one accent color and every value
  printed. No chart library, so nothing depends on hovering or on color.

## Privacy

Client and employer figures never appear here. Screenshots of internal tools
use fictional sample data with placeholder names and reserved 555 phone
numbers. Client sites are shown through their public pages only.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000. `npm run lint` and `npm run build` should
both pass before a change ships.

## Where things live

| Path | What it holds |
| --- | --- |
| `content/` | Every word on the site, plus the sample data files |
| `app/` | The home page, case study pages and the report page |
| `components/` | Header, sections, screenshot frames, charts and the report controls |
| `public/work/` | Screenshots as WebP, one folder per project |
| `scripts/` | The seeded generator for the report's shelf count |

## Fonts

Bricolage Grotesque and IBM Plex Sans, both under the SIL Open Font License.
The license files sit next to the fonts in `app/fonts`.
