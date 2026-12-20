# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## Samostatný statický web

`bun run build:static` kdykoliv vytvoří `dist/index.html`, `dist/global.css` a `dist/script.js` ze stejného obsahu jako živý web. Export se spouští také po úspěšném `bun run build`.

Tyto tři soubory nahrajte společně na běžný statický hosting. Export nepotřebuje serverový runtime ani React v prohlížeči. Webové fonty se načítají z Google Fonts; bez internetu se použije systémový font. Kopírování příkazů vyžaduje HTTPS nebo localhost, jinak stránka nabídne ruční kopírování.
