// Devuelve la dirección de una imagen o canción.
// - En Lovable (base "/"): usa el archivo guardado en Lovable, como siempre.
// - En GitHub Pages: usa la copia guardada en public/media/ dentro del repositorio.
type Asset = { url: string; original_filename: string };

export function media(asset: Asset): string {
  const base = import.meta.env.BASE_URL;
  if (base === "/") return asset.url;
  return `${base}media/${asset.original_filename}`;
}
