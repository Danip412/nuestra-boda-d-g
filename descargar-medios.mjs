// Copia las fotos y la música que Lovable guarda en su servidor a public/media/,
// para que la invitación en GitHub Pages no dependa de Lovable.
// Uso: node scripts/descargar-medios.mjs https://tu-proyecto.lovable.app
import { readdir, readFile, writeFile, mkdir } from "node:fs/promises";

const site = (process.argv[2] || "").trim().replace(/\/+$/, "");
if (!/^https:\/\//.test(site)) {
  console.error("Indica la dirección de tu invitación publicada en Lovable, por ejemplo https://nuestra-boda.lovable.app");
  process.exit(1);
}

await mkdir("public/media", { recursive: true });
const files = (await readdir("src/assets")).filter((f) => f.endsWith(".asset.json"));
let failed = 0;
for (const f of files) {
  const asset = JSON.parse(await readFile(`src/assets/${f}`, "utf8"));
  const res = await fetch(site + asset.url);
  const type = res.headers.get("content-type") || "";
  if (!res.ok || type.includes("text/html")) {
    console.error(`✗ ${asset.original_filename}: no se pudo descargar (${res.status})`);
    failed++;
    continue;
  }
  await writeFile(`public/media/${asset.original_filename}`, Buffer.from(await res.arrayBuffer()));
  console.log(`✓ ${asset.original_filename}`);
}
if (failed) process.exit(1);
console.log(`Listo: ${files.length} archivos en public/media/`);
