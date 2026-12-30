import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.ts"],
    environment: "node",
    // (stylesheets read as text, tests/page-resources.test.ts; other CSS imports stay empty)
    css: { include: /\?raw/ },
    testTimeout: 30_000
  }
});
