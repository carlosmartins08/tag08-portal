import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import path from "node:path";
import { prioritizeHome } from "./home-startup.mjs";

const root = process.cwd();
const standaloneRoot = path.join(root, ".next", "standalone");
const copies = [
  [path.join(root, "public"), path.join(standaloneRoot, "public")],
  [path.join(root, ".next", "static"), path.join(standaloneRoot, ".next", "static")]
];

for (const [source, destination] of copies) {
  if (!existsSync(source)) continue;
  mkdirSync(path.dirname(destination), { recursive: true });
  cpSync(source, destination, { recursive: true, force: true });
}

for (const environmentFile of [".env", ".env.local", ".env.development", ".env.production", ".env.test"]) {
  rmSync(path.join(standaloneRoot, environmentFile), { force: true });
}

// Only the server output is changed. Keep the source pages and RSC payloads intact.
for (const locale of ["pt", "en", "es"]) {
  const file = path.join(standaloneRoot, ".next", "server", "app", locale + ".html");
  if (!existsSync(file)) continue;
  const html = readFileSync(file, "utf8");
  const optimized = prioritizeHome(html);
  if (optimized !== html) writeFileSync(file, optimized);
}
