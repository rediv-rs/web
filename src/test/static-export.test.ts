import { readFileSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";

describe("Standalone static export", () => {
  it("creates index.html, global.css and script.js with relative asset references", () => {
    execFileSync("bun", ["run", "build:static"], { stdio: "pipe" });
    expect(readdirSync("dist")).toEqual(expect.arrayContaining(["index.html", "global.css", "script.js"]));
    const html = readFileSync("dist/index.html", "utf8");
    expect(html).toContain('href="./global.css"');
    expect(html).toContain('src="./script.js"');
    expect(html).toContain('lang="en"');
    expect(html).toContain('Rust you can see');
    expect(html).not.toContain('můžete');
    expect(html).not.toContain('/_serverFn/');
    expect(readFileSync("dist/global.css", "utf8")).toContain(".intro-section");
    expect(readFileSync("dist/script.js", "utf8")).toContain("navigator.clipboard.writeText");
  });
});
