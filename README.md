# Singul Echo

Personal blog built with [Astro](https://astro.build) and the
[astro-theme-pure](https://github.com/cworld1/astro-theme-pure) theme.

The existing project toolchain is kept: `unplugin-auto-import`,
`unplugin-icons`, the `@` alias, ESLint + Prettier, and the original scripts.

## Commands

| Command            | Action                                       |
| :----------------- | :------------------------------------------- |
| `npm install`      | Install dependencies                         |
| `npm run dev`      | Start the dev server at `localhost:4321`     |
| `npm run dev-host` | Start the dev server on all interfaces       |
| `npm run build`    | Build the production site to `./dist/`       |
| `npm run preview`  | Preview the build output locally             |
| `npm run astro check` | Type-check with `astro check`             |
| `npm run format`   | Format `src/` with Prettier                  |
| `npm run lint`     | Lint with ESLint                             |
| `npm run clean`    | Remove generated build/type files            |

## Where to edit

- `src/site.config.ts` — title, author, header/footer, integrations (search,
  comments, links, typography, lightbox). Waline comments are **disabled**;
  point `integ.waline.server` at your own server before enabling.
- `src/content/blog/` — blog posts (Markdown/MDX).
- `src/content/docs/` — theme documentation collection.
- `src/assets/styles/app.css` — theme colors / CSS variables.
- `uno.config.ts` — UnoCSS presets, theme colors, typography.

## Toolchain notes

- The theme is `astro-pure@1.4.9`, which targets **Astro 6.4.8**. The React /
  MDX / sitemap integrations are therefore pinned to their Astro 6-compatible
  versions (`@astrojs/react@5`, `@astrojs/mdx@5.0.4`, `@astrojs/sitemap@3.7.2`),
  and `vite` is pinned to `7.3.8` so the theme, React plugin and UnoCSS share a
  single Vite copy.
- Aliases added for the theme on top of `@/*`:
  `@/site-config` → `src/site.config.ts` and `@/public/*` → `public/*`.

## UnoCSS class sorting in Prettier

Classes are sorted by [`prettier-plugin-unocss`](https://www.npmjs.com/package/prettier-plugin-unocss)
— the Prettier counterpart to Tailwind's `prettier-plugin-tailwindcss`. It reads
`uno.config.ts` and follows the official UnoCSS ordering. It is added to the
existing `.prettierrc.json` after `prettier-plugin-astro`:

```json
"plugins": ["prettier-plugin-astro", "prettier-plugin-unocss"]
```

`npm run format` applies your project style (4-space, double quotes) **and**
sorts UnoCSS classes across `src/`.

> Requires Node.js >= 22.18 (the project targets >= 22.23.4).

## Credits

Theme by [cworld1/astro-theme-pure](https://github.com/cworld1/astro-theme-pure).
