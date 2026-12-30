// The pages load their styles, fonts and scripts from the game's own origin.
import { describe, expect, it } from "vitest";

// (the pages vite.config.ts builds; the design studies beside them are hundreds of MB and ship nowhere)
const pages = Object.entries(
  import.meta.glob<string>(["../index.html", "../vehicles.html", "../models.html", "../record-viewer.html", "../radio-probe.html"], { query: "?raw", import: "default", eager: true })
);

describe("the built pages", () => {
  it("load no stylesheet, font or script from another origin", () => {
    expect(pages.length).toBe(5);
    for (const [name, html] of pages) {
      // (tags in either quote, and what a style block pulls in)
      const external = [...html.matchAll(/<(?:link|script)\b[^>]*?\b(?:href|src)=["'](?:https?:)?\/\/[^"']*["']|(?:@import\s+(?:url\()?|url\()\s*["']?(?:https?:)?\/\/[^"')\s]*/g)].map((m) => m[0]);
      expect(external, name).toEqual([]);
    }
  });

  it("limits the game page to its own scripts, and it has no inline one", () => {
    const html = pages.find(([name]) => name === "../index.html")![1];
    expect(html).toContain(`<meta http-equiv="Content-Security-Policy" content="script-src 'self'; object-src 'none'; base-uri 'self'" />`);
    // (an inline script would be blocked by that policy)
    for (const [tag] of html.matchAll(/<script\b[^>]*>/g)) expect(tag).toContain(" src=");
  });
});
