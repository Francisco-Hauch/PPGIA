/**
 * After `react-router build`:
 * 1. With BASE_PATH=/repo/, React Router nests prerendered pages under build/client/repo/.
 *    GitHub Pages already serves the artifact at /repo/, so lift them to build/client/.
 * 2. GitHub Pages serves /404.html for unknown paths: publish the prerendered 404 route there.
 */
import fs from "node:fs";
import path from "node:path";

const client = path.resolve("build/client");
const base = (process.env.BASE_PATH ?? "/").replace(/^\/|\/$/g, "");

if (base) {
  const nested = path.join(client, base);
  if (fs.existsSync(nested)) {
    fs.cpSync(nested, client, { recursive: true, force: true });
    fs.rmSync(nested, { recursive: true, force: true });
  }
}
fs.copyFileSync(path.join(client, "404/index.html"), path.join(client, "404.html"));
fs.writeFileSync(path.join(client, ".nojekyll"), "");
console.log(`postbuild: base="/${base}" → 404.html + .nojekyll`);
