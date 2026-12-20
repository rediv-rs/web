import { createFileRoute } from "@tanstack/react-router";
import RedivPage from "@/components/rediv-page";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Rediv — Rozhraní v Rustu. Bez kompromisů v myšlení." },
    { name: "description", content: "Poznejte Rediv: otevřený SDK pro webová a desktopová rozhraní v Rustu, s .rsx šablonami, WebAssembly a podporou VS Code." },
    { property: "og:title", content: "Rediv — Rust, který můžete vidět." },
    { property: "og:description", content: "Jeden jazyk. Web i desktop. Objevte experimentální SDK Rediv a začněte s první komponentou." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: RedivPage,
});

