import { readdir, mkdir } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import sharp from "sharp";
import { pdf } from "pdf-to-img";

const outputDir = path.resolve("public/certs/thumbs");
await mkdir(outputDir, { recursive: true });
for (const folder of ["public/certs", "public/certificates"]) {
  for (const name of await readdir(folder)) {
    const fullPath = path.resolve(folder, name);
    const ext = path.extname(name).toLowerCase();
    const base = path.parse(name).name;
    const prefix = folder.endsWith("certificates") ? "legacy-" : "";
    const output = path.join(outputDir, `${prefix}${base}.webp`);
    if (name.toLowerCase() === "thumbs") continue;
    if ([".png", ".jpg", ".jpeg", ".webp"].includes(ext)) {
      await sharp(fullPath).resize({ width: 800, withoutEnlargement: true }).webp({ quality: 82 }).toFile(output);
    } else if (ext === ".pdf") {
      const document = await pdf(fullPath, { scale: 2 });
      try {
        const page = await document.getPage(1);
        await sharp(page).resize({ width: 800, withoutEnlargement: true }).webp({ quality: 82 }).toFile(output);
      } finally { await document.destroy(); }
    } else continue;
    process.stdout.write(`${fullPath} -> ${output}\n`);
  }
}
