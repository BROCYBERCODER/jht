import type { ESLint } from "eslint";

const config: ESLint.ConfigData = {
  extends: ["next/core-web-vitals"],
  rules: {
    "@next/next/no-html-link-for-pages": "off",
    "react-hooks/exhaustive-deps": "warn",
  },
};

export default config;
