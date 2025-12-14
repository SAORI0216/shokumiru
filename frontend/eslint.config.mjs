// eslint.config.mjs
import { defineConfig } from "eslint";
import next from "eslint-config-next";
import globals from "globals";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";

export default defineConfig([
  // Next.js 推奨ルール
  ...next(),

  {
    files: ["**/*.ts", "**/*.tsx"],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
      },
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    plugins: {
      "@typescript-eslint": tsPlugin,
    },
    rules: {
      // -------- 基本的な推奨ルール -------- //
      "@typescript-eslint/no-unused-vars": ["warn"],
      "no-console": "off",
      "no-unused-vars": "off",

      // -------- Prettier とコンフリクトしない -------- //
      "max-len": "off",
      "arrow-body-style": "off",
      "prefer-arrow-callback": "off",

      // -------- React 19 推奨 -------- //
      "react/react-in-jsx-scope": "off",

      // -------- import の順序を整理（Optional） -------- //
      "import/order": [
        "warn",
        {
          groups: ["builtin", "external", "internal", "parent", "sibling", "index"],
          "newlines-between": "always",
        },
      ],
    },
  },
]);
