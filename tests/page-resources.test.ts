// The pages load their styles, fonts and scripts from the game's own origin.
import { describe, expect, it } from "vitest";

// (the pages vite.config.ts builds; the design studies beside them are hundreds of MB and ship nowhere)
const pages = Object.entries(
  import.meta.glob<string>(["../index.html", "../vehicles.html", "../models.html", "../record-viewer.html", "../radio-probe.html"], { query: "?raw", import: "default", eager: true })
);

const styles = Object.entries(import.meta.glob<string>("../src/**/*.css", { query: "?raw", import: "default", eager: true }));

/** Tags that load from another origin (quoted or not, any case), and what a stylesheet or style block pulls in. */
const external = (text: string): string[] =>
  [...text.matchAll(/<(?:link|script)\b[^>]*?\b(?:href|src)\s*=\s*["']?(?:https?:)?\/\/[^"'\s>]*|(?:@import\s*(?:url\()?|url\()\s*["']?(?:https?:)?\/\/[^"')\s]*/gi)].map((m) => m[0]);

describe("the built pages", () => {
  it("sees a foreign resource however it is written", () => {
    for (const sample of [
      `<script src="https://cdn.example/a.js"></script>`,
      `<SCRIPT SRC=//cdn.example/a.js></SCRIPT>`,
      `<link rel=stylesheet href=https://cdn.example/a.css>`,
      `<link href = 'http://cdn.example/a.css'>`,
      `@IMPORT "//cdn.example/a.css";`,
      `@import"https://cdn.example/a.css";`,
      `@font-face { src: URL(https://cdn.example/a.woff2); }`
    ])
      expect(external(sample), sample).toHaveLength(1);
    expect(external(`<script src="/a.js"></script><link href=./a.css> url(data:image/png;base64,AA) url("a.png")`)).toEqual([]);
  });

  it("load no stylesheet, font or script from another origin", () => {
    expect(pages.length).toBe(5);
    expect(styles.length).toBeGreaterThan(3);
    // (Vitest hands out empty stylesheets unless vitest.config.ts asks for the raw text)
    for (const [name, text] of styles) expect(text.length, name).toBeGreaterThan(0);
    for (const [name, text] of [...pages, ...styles]) expect(external(text), name).toEqual([]);
  });

  it("limits the game page to its own scripts, and it has no inline one", () => {
    const html = pages.find(([name]) => name === "../index.html")![1];
    expect(html).toContain(`<meta http-equiv="Content-Security-Policy" content="script-src 'self'; object-src 'none'; base-uri 'self'" />`);
    // (an inline script would be blocked by that policy)
    for (const [tag] of html.matchAll(/<script\b[^>]*>/g)) expect(tag).toContain(" src=");
  });
});
