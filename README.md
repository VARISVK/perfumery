# Elixir

A perfume and decant catalogue built with Next.js, React and Tailwind CSS.

There is no backend. A catalogue is imported from a spreadsheet and kept in the browser's
`localStorage`, so each visitor only sees what was imported in their own browser. Prices are in
AED. Cart, favourite, share and the navigation links are placeholders.

## Setup

Requires Node.js 22.12 or newer. No environment variables are needed.

```bash
npm ci
npm run dev
```

Open <http://localhost:3000>, then use the settings (gear) icon to import a spreadsheet.

## Spreadsheet format

The first sheet of an `.xlsx` or `.xls` file is read, with these column headers:

`Perfume name`, `Brand`, `2ml`, `6ml`, `8ml`, `30ml`, `Retail pack`, `inspiration`

Images are matched by perfume name (case-sensitive, surrounding spaces ignored):

| Image         | Path under `public/perfume_data/` |
| ------------- | --------------------------------- |
| Bottle        | `bottle/<name>.png`               |
| Scent profile | `Scent profile/<name> (2).png`    |
| Notes         | `Notes/<name> (3).png`            |

A perfume without a bottle image is not listed.

Only import spreadsheets you trust: the `xlsx` package on npm has unpatched advisories.

## Checks

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run format:check
```
