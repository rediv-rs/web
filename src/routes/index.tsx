import { createFileRoute } from "@tanstack/react-router";
import RedivPage from "@/components/rediv-page";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Rediv — Interfaces in Rust. No compromises in thinking." },
    { name: "description", content: "Meet Rediv: an open SDK for web and desktop interfaces in Rust, with .rsx templates, WebAssembly and VS Code support." },
    { property: "og:title", content: "Rediv — Rust you can see." },
    { property: "og:description", content: "One language. Web and desktop. Discover the experimental Rediv SDK and start with your first component." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: RedivPage,
});

