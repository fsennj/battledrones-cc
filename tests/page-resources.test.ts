// The pages load their styles, fonts and scripts from the game's own origin.
import { describe, expect, it } from "vitest";

const pages = Object.entries(import.meta.glob<string>("../*.html", { query: "?raw", import: "default", eager: true }));

describe("the built pages", () => {
  it("load no stylesheet, font or script from another origin", () => {
    expect(pages.length).toBeGreaterThan(3);
    for (const [name, html] of pages) {
      const external = [...html.matchAll(/<(?:link|script)\b[^>]*?\b(?:href|src)="(?:https?:)?\/\/[^"]*"/g)].map((m) => m[0]);
      expect(external, name).toEqual([]);
    }
  });
});
