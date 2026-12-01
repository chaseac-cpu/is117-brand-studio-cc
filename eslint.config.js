import js from "@eslint/js";
import globals from "globals";

export default [
  {
    ignores: [
      "node_modules/**",
      "playwright-report/**",
      "test-results/**",
      "is117-brand-studio-cc/**",
      "campus-marketplace/**",
      ".preview/**",
    ],
  },
  js.configs.recommended,
  {
    files: ["**/*.js", "**/*.mjs"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: globals.node,
    },
  },
  {
    files: ["public/**/*.js", "tests/browser/**/*.js"],
    languageOptions: { globals: globals.browser },
  },
];
