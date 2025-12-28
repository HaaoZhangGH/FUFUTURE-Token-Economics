# FUFUTURE Investor Landing (Astro)

Static, investor-facing landing page for explaining FUFUTURE’s economics model (dual-entity structure, fees, allocation, buyback/burn).

## 🚀 Project Structure

```text
landing/
├── public/
│   └── images/           # logo.svg / logo_solo.svg
├── src/
│   ├── components/       # UI building blocks
│   ├── layouts/          # BaseLayout (theme/lang/scrollspy)
│   ├── sections/         # Page sections (scrollytelling)
│   └── pages/            # Routes (index.astro)
└── package.json
```

## 🧞 Commands

All commands are run from `landing/`:

| Command         | Action                               |
| :-------------- | :----------------------------------- |
| `npm install`   | Install dependencies                 |
| `npm run dev`   | Start dev server at `localhost:4321` |
| `npm run build` | Build production site to `./dist/`   |
| `npm run preview` | Preview the production build       |

## Notes

- Main entry: `src/pages/index.astro`
- Content sections: `src/sections/*`
- Theme + language toggles and scrollspy: `src/layouts/BaseLayout.astro`
