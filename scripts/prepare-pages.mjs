// GitHub Pages serves main at the repository root. Keep Vite's editable HTML in app/.
import { cp, copyFile, mkdir } from "node:fs/promises";
await mkdir("assets", { recursive: true });
await cp("dist/assets", "assets", { recursive: true });
await cp("dist/art", "art", { recursive: true });
await copyFile("dist/geojit.webp", "geojit.webp");
await copyFile("dist/index.html", "index.html");
