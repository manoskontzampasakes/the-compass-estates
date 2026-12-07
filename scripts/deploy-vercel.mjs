#!/usr/bin/env node
/**
 * Production deploy to Vercel using VERCEL_TOKEN from .env.local / env.
 *
 * Usage:
 *   1. Put your token in .env.local → VERCEL_TOKEN=...
 *   2. npm run deploy:vercel
 */
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

function loadEnvFile(filePath) {
  if (!existsSync(filePath)) return;
  const text = readFileSync(filePath, "utf8");
  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env) || process.env[key] === "") {
      process.env[key] = value;
    }
  }
}

loadEnvFile(resolve(process.cwd(), ".env.local"));
loadEnvFile(resolve(process.cwd(), ".env"));

const token = process.env.VERCEL_TOKEN?.trim();
const project =
  process.env.VERCEL_PROJECT_NAME?.trim() || "the-compass-estates";
const scope = process.env.VERCEL_SCOPE?.trim();

if (!token) {
  console.error(`
Missing VERCEL_TOKEN.

1. Open https://vercel.com/account/tokens and create a token
2. Put it in .env.local:

   VERCEL_TOKEN=your_token_here
   VERCEL_PROJECT_NAME=the-compass-estates

3. Run again: npm run deploy:vercel
`);
  process.exit(1);
}

const args = [
  "vercel",
  "deploy",
  "--prod",
  "--yes",
  "--token",
  token,
  "--project",
  project,
  "--create-if-missing",
];

if (scope) {
  args.push("--scope", scope);
}

console.log(`Deploying to Vercel project "${project}"...`);

const result = spawnSync("npx", args, {
  stdio: "inherit",
  env: process.env,
  shell: process.platform === "win32",
});

process.exit(result.status ?? 1);
