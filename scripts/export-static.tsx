import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import RedivPage from "../src/components/rediv-page";

// This is an offline build script, not code deployed to the Worker runtime.
// Render the same content as the live app, then add standalone interactions.
const root = resolve(import.meta.dirname, "..");
const output = resolve(root, "dist");
await mkdir(output, { recursive: true });
const rawCss = await readFile(resolve(root, "src/styles.css"), "utf8");
// All presentation styles are native CSS; Tailwind directives only serve the app.
const css = rawCss.slice(rawCss.indexOf(":root {")) + `
:root { --font-sans: "Inter", Arial, sans-serif; }
.sr-only { position:absolute; width:1px; height:1px; padding:0; margin:-1px; overflow:hidden; clip-path:inset(50%); white-space:nowrap; border:0; }
`;
const body = renderToStaticMarkup(<RedivPage />);
const icon = await readFile(resolve(root, "public/favicon.svg"), "utf8");
const html = `<!DOCTYPE html>
<html lang="cs">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Rediv — Rust, který můžete vidět.</title>
<meta name="description" content="Otevřený SDK pro webová a desktopová rozhraní v Rustu. Poznejte .rsx šablony, WebAssembly a první kroky s Rediv.">
<meta property="og:title" content="Rediv — Rust, který můžete vidět.">
<meta property="og:description" content="Jeden jazyk. Web i desktop. Objevte experimentální SDK Rediv.">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(icon)}">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;650;700;800&family=JetBrains+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="./global.css">
<script src="./script.js" defer></script>
</head>
<body>${body}</body>
</html>
`;
const script = `"use strict";
const menu = document.querySelector(".mobile-menu");
const navigation = document.querySelector(".main-nav");
const openIcon = menu ? menu.innerHTML : "";
function closeMenu() {
  navigation?.classList.remove("is-open");
  menu?.setAttribute("aria-expanded", "false");
  menu?.setAttribute("aria-label", "Otevřít navigaci");
  if (menu) menu.innerHTML = openIcon;
}
menu?.addEventListener("click", () => {
  const opened = navigation?.classList.toggle("is-open") ?? false;
  menu.setAttribute("aria-expanded", String(opened));
  menu.setAttribute("aria-label", opened ? "Zavřít navigaci" : "Otevřít navigaci");
  menu.innerHTML = opened ? '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>' : openIcon;
});
navigation?.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });
const copy = document.querySelector('[aria-label="Zkopírovat příkaz"]');
const status = document.querySelector('[role="status"]');
if (copy) {
  copy.disabled = false;
  copy.addEventListener("click", async () => {
    const command = document.querySelector(".command-row code")?.textContent ?? "";
    try {
      await navigator.clipboard.writeText(command);
      if (status) status.textContent = "Příkaz zkopírován.";
      copy.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m20 6-11 11-5-5"/></svg>';
    } catch {
      if (status) status.textContent = "Kopírování není dostupné. Označte příkaz a zkopírujte ho ručně.";
    }
  });
}
`;
await Promise.all([
  writeFile(resolve(output, "index.html"), html),
  writeFile(resolve(output, "global.css"), css),
  writeFile(resolve(output, "script.js"), script),
]);
console.log("Vytvořeno: dist/index.html, dist/global.css, dist/script.js");
