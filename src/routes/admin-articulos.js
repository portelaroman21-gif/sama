/* ============================================================
   Artículos: editor + alta/edición + acciones de estado (Módulos C/D).
   Estados: borrador · publicado · eliminado (soft delete, nunca DELETE).
   ============================================================ */
import { Router } from "express";
import { query } from "../config/db.js";
import { slugify } from "../cms/slug.js";
import { sanitizeHtml } from "../cms/sanitize.js";
import { adminLayout, esc, stripTags } from "../cms/admin-ui.js";
import { asset } from "../asset-url.js";

const router = Router();

// Quill 2 + tablas (quill-table-better), servidos desde el propio sitio
// (public/assets/vendor) para no depender de un CDN externo.
const QUILL_HEAD = `<link href="${asset("/assets/vendor/quill/quill.snow.css")}" rel="stylesheet">
  <link href="${asset("/assets/vendor/quill-table-better/quill-table-better.css")}" rel="stylesheet">`;
const EDITOR_SCRIPTS = `
  <script src="${asset("/assets/vendor/quill/quill.js")}"></script>
  <script src="${asset("/assets/vendor/quill-table-better/quill-table-better.js")}"></script>
  <script src="${asset("/assets/js/admin-editor.js")}"></script>`;

// ---- Datos auxiliares ----
async function allCategoriesFlat() {
  const { rows } = await query(
    "SELECT id, nombre, slug, parent_id FROM categories ORDER BY nombre"
  );
  const padres = rows.filter((c) => !c.parent_id);
  const out = [];
  for (const p of padres) {
    out.push({ ...p, depth: 0 });
    for (const h of rows.filter((c) => c.parent_id === p.id)) out.push({ ...h, depth: 1 });
  }
  // categorías huérfanas (padre borrado) al final
  for (const c of rows) if (c.parent_id && !padres.some((p) => p.id === c.parent_id)) out.push({ ...c, depth: 1 });
  return out;
}

async function uniqueSlug(base, excludeId = null) {
  const root = base || "articulo";
  let slug = root;
  let i = 1;
  // eslint-disable-next-line no-constant-condition
  while (true) {
    const { rows } = await query(
      "SELECT id FROM articles WHERE slug=$1 AND ($2::int IS NULL OR id <> $2)",
      [slug, excludeId]
    );
    if (!rows.length) return slug;
    i += 1;
    slug = `${root}-${i}`;
  }
}

async function setCategories(articleId, catIds) {
  await query("DELETE FROM article_categories WHERE article_id=$1", [articleId]);
  for (const cid of catIds) {
    await query(
      "INSERT INTO article_categories(article_id, category_id) VALUES ($1,$2) ON CONFLICT DO NOTHING",
      [articleId, cid]
    );
  }
}

function readForm(b = {}) {
  return {
    titulo: String(b.titulo || "").trim(),
    slug: slugify(b.slug || ""),
    descripcion: String(b.descripcion || "").trim(),
    keyword: String(b.keyword || "").trim(),
    imagen: String(b.imagen_destacada || "").trim(),
    alt: String(b.imagen_alt || "").trim(),
    caption: String(b.imagen_caption || "").trim(),
    contenido: sanitizeHtml(b.contenido_html || ""),
    // SEO title propio (ES) + versión en inglés (Semana 16/11)
    seoTitle: String(b.seo_title || "").trim(),
    tituloEn: String(b.titulo_en || "").trim(),
    slugEn: slugify(String(b.slug_en || "").trim()),
    seoTitleEn: String(b.seo_title_en || "").trim(),
    descripcionEn: String(b.descripcion_en || "").trim(),
    keywordEn: String(b.keyword_en || "").trim(),
    altEn: String(b.imagen_alt_en || "").trim(),
    imagenEn: String(b.imagen_destacada_en || "").trim(),
    captionEn: String(b.imagen_caption_en || "").trim(),
    contenidoEn: sanitizeHtml(b.contenido_html_en || ""),
    categorias: [].concat(b.categorias || []).filter(Boolean).map(Number).filter(Number.isFinite),
    accion: String(b.accion || "guardar"),
  };
}

function validate(d) {
  const e = [];
  if (!d.titulo) e.push("El título es obligatorio.");
  if (d.accion === "publicar") {
    if (!stripTags(d.contenido)) e.push("No se puede publicar un artículo sin contenido.");
    if (d.imagen && !d.alt) e.push("La imagen destacada necesita texto ALT antes de publicar.");
  }
  // Versión EN: o completa (título + contenido) o vacía. Sin las dos, no se publica en /en/.
  const enTit = !!d.tituloEn, enBody = !!stripTags(d.contenidoEn);
  if (enTit !== enBody) e.push("Versión en inglés incompleta: cargá el título (EN) y el contenido (EN), o dejá ambos vacíos.");
  return e;
}

// ---- Vista del editor ----
// Campo en inglés: va debajo de su par en español, marcado con la bandera.
const enField = (inner) => `<div class="adm-en-field"><span class="adm-flag" title="Inglés">🇺🇸</span>${inner}</div>`;

function editorPage({ art = {}, cats = [], selected = [], user, errors = [], ok = false, isNew = false }) {
  const enListo = !!(art.titulo_en && stripTags(art.contenido_html_en || "").trim());
  const sel = new Set(selected.map(Number));
  const catInputs = cats.length
    ? cats
        .map(
          (c) => `<label class="adm-check${c.depth ? " adm-check--hijo" : ""}">
        <input type="checkbox" name="categorias" value="${c.id}"${sel.has(c.id) ? " checked" : ""}>
        <span>${esc(c.nombre)}</span></label>`
        )
        .join("")
    : `<p class="adm-hint">No hay categorías. Creá algunas en <a href="/admin/categorias">Categorías</a>.</p>`;

  const estado = art.estado || "borrador";
  const isDraftLike = isNew || estado === "borrador";
  // Botón de guardar: su etiqueta y estilo dependen del estado actual.
  const saveClass = estado === "publicado" ? "adm-btn adm-btn--primary" : "adm-btn";
  const saveLabel = isDraftLike ? "Guardar borrador" : "Guardar cambios";
  const acciones = [`<button class="${saveClass}" name="accion" value="guardar" type="submit">${saveLabel}</button>`];
  if (estado !== "publicado")
    acciones.push(`<button class="adm-btn adm-btn--primary" name="accion" value="publicar" type="submit">Publicar</button>`);
  else
    acciones.push(`<button class="adm-btn" name="accion" value="despublicar" type="submit">Despublicar</button>`);
  if (estado === "eliminado")
    acciones.push(`<button class="adm-btn" name="accion" value="restaurar" type="submit">Restaurar</button>`);
  if (!isNew && estado !== "eliminado")
    acciones.push(`<button class="adm-btn adm-btn--danger" name="accion" value="eliminar" type="submit" data-confirm="¿Eliminar este artículo? Se oculta de la web pero queda guardado.">Eliminar</button>`);

  const verWeb =
    estado === "publicado" && art.slug
      ? `<a class="adm-verweb" href="/blog/${esc(art.slug)}/" target="_blank" rel="noopener">Ver en la web ↗</a>` +
        (art.titulo_en && art.contenido_html_en ? ` <a class="adm-verweb" href="/en/blog/${esc(art.slug_en || art.slug)}/" target="_blank" rel="noopener">EN ↗</a>` : "")
      : "";

  const alerts =
    (errors.length ? `<div class="adm-error">${errors.map(esc).join("<br>")}</div>` : "") +
    (ok ? `<div class="adm-ok">Guardado.</div>` : "");

  const body = `
  <form class="adm-editor" method="post" action="${isNew ? "/admin/articulos" : `/admin/articulos/${art.id}`}" data-editor>
    <header class="adm-head adm-head--editor">
      <div><a class="adm-back" href="/admin/">← Artículos</a><h1>${isNew ? "Nuevo artículo" : "Editar artículo"}</h1></div>
      <div class="adm-editor-actions">${verWeb}${acciones.join("")}</div>
    </header>
    ${alerts}
    <div class="adm-editor-grid">
      <div class="adm-editor-main">
        <div class="adm-bi">
          <input class="adm-titulo" type="text" name="titulo" placeholder="Título del artículo (H1)" value="${esc(art.titulo || "")}" data-titulo required>
          ${enField(`<input class="adm-titulo adm-titulo--en" type="text" name="titulo_en" placeholder="Title in English (H1) — vacío = el artículo no se publica en inglés" value="${esc(art.titulo_en || "")}">`)}
        </div>
        <div class="adm-quill-wrap">
          <div id="editor"></div>
        </div>
        <input type="hidden" name="contenido_html" data-contenido>
        <template data-contenido-inicial>${art.contenido_html || ""}</template>

        <div class="adm-en-block">
          <div class="adm-en-head">
            <span class="adm-flag">🇺🇸</span> <strong>Contenido en inglés</strong>
            <span class="adm-hint">vacío = el artículo no se publica en inglés. Las imágenes que insertes acá llevan su propio ALT en inglés.</span>
            <button type="button" class="adm-btn adm-btn--sm" data-copy-es>Copiar el contenido en español como base</button>
          </div>
          <div class="adm-quill-wrap"><div id="editor-en"></div></div>
          <input type="hidden" name="contenido_html_en" data-contenido-en>
          <template data-contenido-inicial-en>${art.contenido_html_en || ""}</template>
        </div>
      </div>

      <aside class="adm-editor-side">
        <div class="adm-panel">
          <h2>Estado</h2>
          <p class="adm-estado-row">${
            { publicado: "🟢 Publicado", borrador: "🟡 Borrador", eliminado: "🔴 Eliminado" }[estado] || estado
          }</p>
          <p class="adm-estado-row adm-estado-en">${enListo ? "🇺🇸 Versión en inglés: lista" : "🇺🇸 Versión en inglés: sin traducir (no aparece en /en/)"}</p>
        </div>
        <div class="adm-panel">
          <h2>Categorías</h2>
          <div class="adm-checks">${catInputs}</div>
        </div>
        <div class="adm-panel">
          <h2>SEO</h2>
          <label class="adm-field">URL (slug)
            <span class="adm-slug"><em>/blog/</em><input type="text" name="slug" value="${esc(art.slug || "")}" data-slug placeholder="se-genera-del-titulo">/</span>
          </label>
          ${enField(`<label class="adm-field">URL en inglés <span class="adm-hint">vacío = mismo slug · no cambiar una vez publicado</span>
            <span class="adm-slug"><em>/en/blog/</em><input type="text" name="slug_en" value="${esc(art.slug_en || "")}" placeholder="${esc(art.slug || "mismo-slug")}">/</span>
          </label>`)}
          <label class="adm-field">Title SEO <span class="adm-hint">(pestaña de Google; vacío = título + " | Sama Forwarding")</span>
            <input type="text" name="seo_title" value="${esc(art.seo_title || "")}" maxlength="90" placeholder="Ej: Consolidar carga desde China: cómo decidir | Sama Forwarding">
          </label>
          ${enField(`<label class="adm-field">Title SEO en inglés
            <input type="text" name="seo_title_en" value="${esc(art.seo_title_en || "")}" maxlength="90" placeholder="Ex: Consolidating Shipments from China | Sama Forwarding">
          </label>`)}
          <label class="adm-field">Palabra clave
            <input type="text" name="keyword" value="${esc(art.keyword || "")}" placeholder="ej: corredor manzanillo bajío">
          </label>
          ${enField(`<label class="adm-field">Palabra clave en inglés
            <input type="text" name="keyword_en" value="${esc(art.keyword_en || "")}" placeholder="ex: China Manzanillo Bajio corridor">
          </label>`)}
          <label class="adm-field">Meta descripción
            <textarea name="descripcion" rows="3" maxlength="180" placeholder="Resumen para Google (máx. 160-180 caracteres)">${esc(art.descripcion || "")}</textarea>
          </label>
          ${enField(`<label class="adm-field">Meta descripción en inglés
            <textarea name="descripcion_en" rows="3" maxlength="180" placeholder="Summary for Google (max. 160-180 characters)">${esc(art.descripcion_en || "")}</textarea>
          </label>`)}
        </div>
        <div class="adm-panel">
          <h2>Imagen destacada</h2>
          <label class="adm-field">URL de la imagen
            <input type="text" name="imagen_destacada" value="${esc(art.imagen_destacada || "")}" placeholder="/assets/img/... o https://..." data-upload>
          </label>
          ${enField(`<label class="adm-field">Imagen en inglés <span class="adm-hint">opcional · vacío = la misma imagen</span>
            <input type="text" name="imagen_destacada_en" value="${esc(art.imagen_destacada_en || "")}" placeholder="Solo si la imagen tiene texto en español" data-upload>
          </label>`)}
          <label class="adm-field">Texto ALT <span class="adm-req">(obligatorio para publicar)</span>
            <input type="text" name="imagen_alt" value="${esc(art.imagen_alt || "")}" placeholder="Describe la imagen">
          </label>
          ${enField(`<label class="adm-field">Texto ALT en inglés
            <input type="text" name="imagen_alt_en" value="${esc(art.imagen_alt_en || "")}" placeholder="Describe the image in English">
          </label>`)}
          <label class="adm-field">Pie de foto
            <input type="text" name="imagen_caption" value="${esc(art.imagen_caption || "")}" placeholder="Opcional">
          </label>
          ${enField(`<label class="adm-field">Pie de foto en inglés
            <input type="text" name="imagen_caption_en" value="${esc(art.imagen_caption_en || "")}" placeholder="Optional">
          </label>`)}
        </div>
      </aside>
    </div>
  </form>
  ${EDITOR_SCRIPTS}`;

  return adminLayout({
    title: isNew ? "Nuevo artículo" : "Editar artículo",
    active: "articulos",
    user,
    head: QUILL_HEAD,
    body,
  });
}

// ---- GET /admin/articulos/nuevo ----
router.get("/nuevo", async (req, res, next) => {
  try {
    res.send(editorPage({ cats: await allCategoriesFlat(), user: req.user, isNew: true }));
  } catch (err) {
    next(err);
  }
});

// ---- POST /admin/articulos  (crear) ----
router.post("/", async (req, res, next) => {
  try {
    const d = readForm(req.body);
    const errors = validate(d);
    if (errors.length) {
      return res.send(
        editorPage({
          art: {
            titulo: d.titulo, slug: d.slug, descripcion: d.descripcion, keyword: d.keyword,
            imagen_destacada: d.imagen, imagen_alt: d.alt, imagen_caption: d.caption,
            contenido_html: d.contenido, seo_title: d.seoTitle, titulo_en: d.tituloEn, slug_en: d.slugEn, seo_title_en: d.seoTitleEn,
            descripcion_en: d.descripcionEn, keyword_en: d.keywordEn, imagen_alt_en: d.altEn,
            imagen_caption_en: d.captionEn, contenido_html_en: d.contenidoEn, imagen_destacada_en: d.imagenEn, estado: "borrador",
          },
          cats: await allCategoriesFlat(), selected: d.categorias, user: req.user, errors, isNew: true,
        })
      );
    }
    const slug = await uniqueSlug(d.slug || slugify(d.titulo));
    const estado = d.accion === "publicar" ? "publicado" : "borrador";
    const { rows } = await query(
      `INSERT INTO articles
         (titulo, slug, descripcion, keyword, contenido_html, imagen_destacada, imagen_alt, imagen_caption, estado, publicado_at,
          seo_title, titulo_en, seo_title_en, descripcion_en, keyword_en, contenido_html_en, imagen_alt_en, imagen_caption_en, slug_en, imagen_destacada_en)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9, CASE WHEN $9='publicado' THEN now() ELSE NULL END,
          $10,$11,$12,$13,$14,$15,$16,$17,$18,$19)
       RETURNING id`,
      [d.titulo, slug, d.descripcion, d.keyword, d.contenido, d.imagen, d.alt, d.caption, estado,
       d.seoTitle, d.tituloEn, d.seoTitleEn, d.descripcionEn, d.keywordEn, d.contenidoEn, d.altEn, d.captionEn, d.slugEn || null, d.imagenEn || null]
    );
    await setCategories(rows[0].id, d.categorias);
    res.redirect(`/admin/articulos/${rows[0].id}/editar?ok=1`);
  } catch (err) {
    next(err);
  }
});

// ---- GET /admin/articulos/:id/editar ----
router.get("/:id/editar", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const { rows } = await query("SELECT * FROM articles WHERE id=$1", [id]);
    if (!rows.length) return next();
    const selected = (
      await query("SELECT category_id FROM article_categories WHERE article_id=$1", [id])
    ).rows.map((r) => r.category_id);
    res.send(
      editorPage({
        art: rows[0],
        cats: await allCategoriesFlat(),
        selected,
        user: req.user,
        ok: req.query.ok === "1",
      })
    );
  } catch (err) {
    next(err);
  }
});

// ---- POST /admin/articulos/:id  (actualizar + acciones de estado) ----
router.post("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const cur = await query("SELECT estado FROM articles WHERE id=$1", [id]);
    if (!cur.rows.length) return next();
    const d = readForm(req.body);

    let estado = cur.rows[0].estado;
    if (d.accion === "publicar") estado = "publicado";
    else if (d.accion === "despublicar") estado = "borrador";
    else if (d.accion === "restaurar") estado = "borrador";
    else if (d.accion === "eliminar") estado = "eliminado";

    const errors = validate({ ...d, accion: estado === "publicado" ? "publicar" : d.accion });
    if (errors.length && d.accion !== "eliminar") {
      const selected = (
        await query("SELECT category_id FROM article_categories WHERE article_id=$1", [id])
      ).rows.map((r) => r.category_id);
      return res.send(
        editorPage({
          art: {
            id, titulo: d.titulo, slug: d.slug, descripcion: d.descripcion, keyword: d.keyword,
            imagen_destacada: d.imagen, imagen_alt: d.alt, imagen_caption: d.caption,
            contenido_html: d.contenido, seo_title: d.seoTitle, titulo_en: d.tituloEn, slug_en: d.slugEn, seo_title_en: d.seoTitleEn,
            descripcion_en: d.descripcionEn, keyword_en: d.keywordEn, imagen_alt_en: d.altEn,
            imagen_caption_en: d.captionEn, contenido_html_en: d.contenidoEn, imagen_destacada_en: d.imagenEn, estado: cur.rows[0].estado,
          },
          cats: await allCategoriesFlat(), selected: d.categorias.length ? d.categorias : selected,
          user: req.user, errors,
        })
      );
    }

    const slug = await uniqueSlug(d.slug || slugify(d.titulo), id);
    await query(
      `UPDATE articles SET
         titulo=$1, slug=$2, descripcion=$3, keyword=$4, contenido_html=$5,
         imagen_destacada=$6, imagen_alt=$7, imagen_caption=$8, estado=$9,
         publicado_at = CASE WHEN $9='publicado' AND publicado_at IS NULL THEN now() ELSE publicado_at END,
         deleted_at   = CASE WHEN $9='eliminado' THEN now() ELSE NULL END,
         seo_title=$11, titulo_en=$12, seo_title_en=$13, descripcion_en=$14, keyword_en=$15,
         contenido_html_en=$16, imagen_alt_en=$17, imagen_caption_en=$18, slug_en=$19, imagen_destacada_en=$20,
         updated_at = now()
       WHERE id=$10`,
      [d.titulo, slug, d.descripcion, d.keyword, d.contenido, d.imagen, d.alt, d.caption, estado, id,
       d.seoTitle, d.tituloEn, d.seoTitleEn, d.descripcionEn, d.keywordEn, d.contenidoEn, d.altEn, d.captionEn, d.slugEn || null, d.imagenEn || null]
    );
    await setCategories(id, d.categorias);

    if (d.accion === "eliminar") return res.redirect("/admin/?estado=eliminado");
    res.redirect(`/admin/articulos/${id}/editar?ok=1`);
  } catch (err) {
    next(err);
  }
});

export default router;
