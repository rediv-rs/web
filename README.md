# Rediv web

Oficiální prezentační web projektu [Rediv](https://github.com/rediv-rs/rediv-rs), malého SDK pro webová a desktopová rozhraní v Rustu.

## Vývoj

```sh
bun install
bun run dev
```

Další příkazy:

```sh
bun run test
bun run lint
bun run build
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## Samostatný statický web

`bun run build:static` kdykoliv vytvoří `dist/index.html`, `dist/global.css` a `dist/script.js` ze stejného obsahu jako živý web. Export se spouští také po úspěšném `bun run build`.

Tyto tři soubory nahrajte společně na běžný statický hosting. Export nepotřebuje serverový runtime ani React v prohlížeči. Webové fonty se načítají z Google Fonts; bez internetu se použije systémový font. Kopírování příkazů vyžaduje HTTPS nebo localhost, jinak stránka nabídne ruční kopírování.
