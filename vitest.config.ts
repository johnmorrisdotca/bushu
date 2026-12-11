import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts", "scripts/data-parse.ts"],
      exclude: ["src/**/*.test.ts", "src/data/**"],
      reporter: ["text", "html"],
      reportOnFailure: true,
      thresholds: { lines: 99, branches: 91, functions: 96, statements: 97 },
    },
  },
});
