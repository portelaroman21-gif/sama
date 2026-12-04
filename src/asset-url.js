/* Versión en la URL de CSS/JS (?v=<hash del contenido>).
   El hosting (GoDaddy/Cloudflare) fuerza "max-age" de 31 días en .css/.js e
   ignora nuestro no-cache: sin esto, después de un deploy el navegador sigue
   usando el CSS viejo hasta que se borra la caché. Con el hash, cada cambio
   de archivo genera una URL nueva y se baja solo. */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const PUBLIC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../public");
const memo = new Map();

export function asset(url) {
  if (!memo.has(url)) {
    let out = url;
    try {
      const h = crypto.createHash("md5").update(fs.readFileSync(path.join(PUBLIC, url))).digest("hex").slice(0, 10);
      out = `${url}?v=${h}`;
    } catch { /* si no existe, queda la URL sin versión */ }
    memo.set(url, out);
  }
  return memo.get(url);
}
