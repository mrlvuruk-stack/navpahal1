import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Exclude backend workspace — it has its own toolchain (Wrangler/esbuild)
    // and its .wrangler/tmp/ bundles contain inline source maps that ESLint
    // mis-parses as unterminated string literals.
    "backend/**",
    "data/**",
  ]),
]);

export default eslintConfig;
