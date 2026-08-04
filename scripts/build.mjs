import { cp, mkdir, rm } from "node:fs/promises";

const dist = new URL("../dist/", import.meta.url);
const root = new URL("../", import.meta.url);

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });

for (const path of ["index.html", "assets", "src"]) {
  await cp(new URL(path, root), new URL(path, dist), { recursive: true });
}

console.log("Built static site to dist/");
