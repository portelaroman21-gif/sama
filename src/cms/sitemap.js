/* ============================================================
   sitemap.xml dinámico (SEO P0 — Semana 16/11).
   Base: el sitemap estático que genera build.mjs (páginas en código).
   Se suman el blog y sus artículos publicados desde Postgres:
   - /blog/ y cada artículo publicado en español.
   - /en/blog/ y cada artículo SOLO si tiene versión en inglés
     (no se publica /en/ sin traducción).
   Si la BD no responde, se sirve el sitemap estático tal cual.
   ============================================================ */
import { readFileSync } from "node:fs";
import path from "node:path";
import { query } from "../config/db.js";
import { site } from "../content/site.mjs";

const isoDate = (d) => (d ? new Date(d).toISOString().slice(0, 10) : null);
const entry = (loc, lastmod) =>
  `  <url><loc>${site.dominio}${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</url>`;

export async function renderSitemap(publicDir) {
  const base = readFileSync(path.join(publicDir, "sitemap.xml"), "utf8");
  let rows = [];
  try {
    ({ rows } = await query(
      `SELECT slug, NULLIF(slug_en, '') AS slug_en, COALESCE(updated_at, publicado_at) AS mod,
              (COALESCE(titulo_en,'') <> '' AND COALESCE(contenido_html_en,'') <> '') AS en
         FROM articles WHERE estado = 'publicado' ORDER BY publicado_at DESC`
    ));
  } catch (err) {
    console.warn("sitemap: BD no disponible, se sirve el estático:", err.message || err);
    return base;
  }
  const lines = [entry("/blog/")];
  for (const r of rows) lines.push(entry(`/blog/${r.slug}/`, isoDate(r.mod)));
  const en = rows.filter((r) => r.en);
  if (en.length) {
    lines.push(entry("/en/blog/"));
    for (const r of en) lines.push(entry(`/en/blog/${r.slug_en || r.slug}/`, isoDate(r.mod)));
  }
  return base.replace("</urlset>", `${lines.join("\n")}\n</urlset>`);
}
