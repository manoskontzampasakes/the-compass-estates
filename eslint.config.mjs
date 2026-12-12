import nextConfig from "eslint-config-next";
import nextTypescript from "eslint-config-next/typescript";

/** @type {import("eslint").Linter.Config[]} */
const eslintConfig = [
  {
    ignores: [".next/**", "node_modules/**", "scripts/**"],
  },
  ...nextConfig,
  ...nextTypescript,
];

export default eslintConfig;
