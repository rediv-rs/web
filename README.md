# Rediv web

Official presentation website for [Rediv](https://github.com/rediv-rs/rediv-rs), a small SDK for web and desktop interfaces in Rust.

## Development

```sh
bun install
bun run dev
```

More commands:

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

## Standalone static website

`bun run build:static` creates `dist/index.html`, `dist/global.css` and `dist/script.js` from the same content as the live website at any time. The export also runs after a successful `bun run build`.

Upload these three files together to any static hosting. The export needs no server runtime and no React in the browser. Web fonts load from Google Fonts; without internet access the system font is used. Copying commands requires HTTPS or localhost, otherwise the page offers manual copying.
