/* ============================================================
   Blog público — renderizado en el SERVIDOR (Módulos G y H).
   Bilingüe (Semana 16/11): cada artículo tiene su versión en inglés
   (titulo_en, contenido_html_en, descripcion_en, …). En /en/blog/ solo se
   publican los artículos que TIENEN traducción; uno sin traducir no aparece
   en el índice EN, no lleva hreflang y su URL /en/ redirige al original.
   Solo se muestran artículos en estado 'publicado'.
   ============================================================ */
import { layout, esc, breadcrumb } from "../templates.mjs";
import { site } from "../content/site.mjs";
import { query } from "../config/db.js";
import { rutas } from "../content/i18n.mjs";
import { getTypography, typographyStyleTag } from "./settings.js";
import { asset } from "../asset-url.js";

const BLOG_CSS = `<link rel="stylesheet" href="${asset("/assets/css/blog.css")}">`;

async function blogHead() {
  return BLOG_CSS + typographyStyleTag(await getTypography());
}

// URLs por idioma (mismo slug; el prefijo /en/ hace de switch de idioma).
const articleUrl = (slug, lang) => (lang === "en" ? `/en/blog/${slug}/` : `/blog/${slug}/`);
// Slug de la versión EN: el propio (slug_en) o, si no tiene, el mismo que en español.
const enSlug = (a) => (a.slug_en && String(a.slug_en).trim()) || a.slug;
const urlOf = (a, lang) => articleUrl(lang === "en" ? enSlug(a) : a.slug, lang);
// Categoría: en inglés usa /en/blog/category/ y su slug propio (si lo tiene).
const catUrl = (c, lang) => (lang === "en" ? `/en/blog/category/${(c.slug_en || "").trim() || c.slug}/` : `/blog/categoria/${c.slug}/`);

const fmtDate = (d, lang) => {
  if (!d) return "";
  try {
    return new Intl.DateTimeFormat(lang === "en" ? "en-US" : "es-MX", { day: "numeric", month: "long", year: "numeric" }).format(new Date(d));
  } catch {
    return "";
  }
};
// ---- Versión por idioma de un artículo / categoría ----
const has = (v) => typeof v === "string" && v.trim() !== "";
export const isTranslated = (a) => has(a.titulo_en) && has(a.contenido_html_en);
const TRANSLATED_SQL = "COALESCE(a.titulo_en,'') <> '' AND COALESCE(a.contenido_html_en,'') <> ''";
const ART_COLS = `a.id, a.titulo, a.slug, a.descripcion, a.keyword, a.contenido_html, a.imagen_destacada,
  a.imagen_alt, a.imagen_caption, a.autor, a.publicado_at, a.updated_at, a.seo_title,
  a.titulo_en, a.seo_title_en, a.descripcion_en, a.keyword_en, a.contenido_html_en,
  a.imagen_alt_en, a.imagen_caption_en, a.slug_en, a.imagen_destacada_en`;

// Enlaces internos del cuerpo EN: rutas en español → su equivalente en inglés
// (p. ej. /diagnostico-logistico/ → /en/logistics-diagnostic/). Red de seguridad
// por si una traducción conserva un enlace a la versión en español.
const ES_TO_EN = Object.values(rutas)
  .filter((r) => r.es !== "/")
  .sort((x, y) => y.es.length - x.es.length);
function localizeLinks(html) {
  return String(html || "").replace(/href="(?:https?:\/\/(?:www\.)?samaforwarding\.com)?(\/[^"#?]*)([^"]*)"/g, (m, path, rest) => {
    if (path.startsWith("/en/") || path.startsWith("/uploads/") || path.startsWith("/assets/")) return m;
    if (path.startsWith("/blog/")) return `href="/en${path}${rest}"`;
    const r = ES_TO_EN.find((x) => path === x.es || path.startsWith(x.es));
    return r ? `href="${r.en}${path.slice(r.es.length)}${rest}"` : m;
  });
}

// Limpia marcas internas del editor de tablas antes de mostrar el artículo.
const cleanBody = (html) => String(html || "").replace(/<temporary\b[^>]*>[\s\S]*?<\/temporary>/gi, "");

function loc(a, lang) {
  if (lang !== "en") return { ...a, contenido_html: cleanBody(a.contenido_html), seoTitle: a.seo_title };
  return {
    ...a,
    titulo: a.titulo_en || a.titulo,
    descripcion: a.descripcion_en || "",
    keyword: a.keyword_en || "",
    contenido_html: cleanBody(localizeLinks(a.contenido_html_en || "")),
    imagen_destacada: a.imagen_destacada_en || a.imagen_destacada,
    imagen_alt: a.imagen_alt_en || a.imagen_alt,
    imagen_caption: a.imagen_caption_en || "",
    seoTitle: a.seo_title_en,
  };
}
const catName = (c, lang) => (lang === "en" && has(c.nombre_en) ? c.nombre_en : c.nombre);

const isoAttr = (d) => (d ? ` datetime="${new Date(d).toISOString()}"` : "");
const stripTags = (html = "") => String(html).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
const excerpt = (article, n = 160) => {
  const base = article.descripcion || stripTags(article.contenido_html);
  return base.length > n ? base.slice(0, n).trim() + "…" : base;
};

// Strings de UI del blog por idioma.
const T = {
  es: {
    crumbHome: "Inicio", crumbBlog: "Blog",
    heroLabel: "Blog · Recursos", heroH1: "Recursos de logística de importación",
    heroP: "Análisis prácticos del corredor China–Manzanillo–Bajío para equipos de compras, logística y operaciones.",
    chipTodos: "Todos", empty: "Todavía no hay artículos publicados", emptyCat: " en esta categoría",
    titIndex: "Guías de logística China–México | Sama Forwarding",
    descIndex: "Consulta análisis de Andrea Vergara para planear importaciones, comparar alternativas y coordinar decisiones desde China hasta el Bajío.",
    descCat: (n) => `Artículos de SAMA Forwarding sobre ${n.toLowerCase()}.`,
    autorRol: "Directora General, Sama Forwarding", seguir: "Sigue leyendo",
  },
  en: {
    crumbHome: "Home", crumbBlog: "Blog",
    heroLabel: "Blog · Resources", heroH1: "China–Mexico import logistics resources",
    heroP: "Practical analysis of the China–Manzanillo–Bajío corridor for procurement, logistics, and operations teams.",
    chipTodos: "All", empty: "There are no published articles yet", emptyCat: " in this category",
    titIndex: "China–Mexico Import Logistics Guides | Sama Forwarding",
    descIndex: "Read insights from Andrea Vergara on planning imports, comparing options and coordinating shipments from China through Manzanillo to the Bajío.",
    descCat: (n) => `SAMA Forwarding articles on ${n.toLowerCase()}.`,
    autorRol: "Managing Director, Sama Forwarding", seguir: "Keep reading",
  },
};

// ---- Consultas ----
async function categoriesForArticles(ids) {
  if (!ids.length) return new Map();
  const { rows } = await query(
    `SELECT ac.article_id, c.id, c.nombre, c.nombre_en, c.slug, c.slug_en
       FROM article_categories ac JOIN categories c ON c.id = ac.category_id
      WHERE ac.article_id = ANY($1) ORDER BY c.nombre`,
    [ids]
  );
  const map = new Map();
  for (const r of rows) {
    if (!map.has(r.article_id)) map.set(r.article_id, []);
    map.get(r.article_id).push({ id: r.id, nombre: r.nombre, nombre_en: r.nombre_en, slug: r.slug, slug_en: r.slug_en });
  }
  return map;
}

async function allCategoriesWithCount(lang = "es") {
  const extra = lang === "en" ? ` AND ${TRANSLATED_SQL}` : "";
  const { rows } = await query(
    `SELECT c.id, c.nombre, c.nombre_en, c.slug, c.slug_en, COUNT(a.id)::int AS n
       FROM categories c
       LEFT JOIN article_categories ac ON ac.category_id = c.id
       LEFT JOIN articles a ON a.id = ac.article_id AND a.estado = 'publicado'${extra}
      GROUP BY c.id HAVING COUNT(a.id) > 0 ORDER BY c.nombre`
  );
  return rows;
}

// ---- LISTADO /blog/ (opcionalmente filtrado por categoría) ----
export async function renderBlogIndex({ categoriaSlug = null, lang = "es" } = {}) {
  const t = T[lang] || T.es;
  let cat = null;
  if (categoriaSlug) {
    // En inglés se acepta el slug propio (slug_en) o el de español; si llega
    // por el de español y existe uno en inglés, 301 a la URL en inglés.
    const r = lang === "en"
      ? await query(
          `SELECT id, nombre, nombre_en, slug, slug_en FROM categories
            WHERE slug_en = $1 OR slug = $1 ORDER BY (slug_en = $1) DESC NULLS LAST LIMIT 1`,
          [categoriaSlug]
        )
      : await query("SELECT id, nombre, nombre_en, slug, slug_en FROM categories WHERE slug=$1", [categoriaSlug]);
    if (!r.rows.length) return null;
    cat = r.rows[0];
    if (lang === "en" && catUrl(cat, "en") !== `/en/blog/category/${categoriaSlug}/`) return { redirect: catUrl(cat, "en"), permanent: true };
  }

  const onlyEn = lang === "en" ? ` AND ${TRANSLATED_SQL}` : "";
  const { rows: raw } = categoriaSlug
    ? await query(
        `SELECT ${ART_COLS}
           FROM articles a JOIN article_categories ac ON ac.article_id = a.id
          WHERE a.estado = 'publicado' AND ac.category_id = $1${onlyEn} ORDER BY a.publicado_at DESC`,
        [cat.id]
      )
    : await query(
        `SELECT ${ART_COLS}
           FROM articles a WHERE a.estado = 'publicado'${onlyEn} ORDER BY a.publicado_at DESC`
      );
  const articles = raw.map((a) => loc(a, lang));

  const catMap = await categoriesForArticles(articles.map((a) => a.id));
  const cats = await allCategoriesWithCount(lang);

  const chips =
    `<a class="blog-chip${categoriaSlug ? "" : " is-active"}" href="${lang === "en" ? "/en/blog/" : "/blog/"}">${esc(t.chipTodos)}</a>` +
    cats.map((c) => `<a class="blog-chip${cat && c.id === cat.id ? " is-active" : ""}" href="${catUrl(c, lang)}">${esc(catName(c, lang))} <span>${c.n}</span></a>`).join("");

  const cards = articles.length
    ? articles.map((a) => {
        const acats = catMap.get(a.id) || [];
        const catLabel = acats.length ? `<span class="blog-card-cat">${esc(catName(acats[0], lang))}</span>` : "";
        const img = a.imagen_destacada
          ? `<img src="${esc(a.imagen_destacada)}" alt="${esc(a.imagen_alt || a.titulo)}" loading="lazy" width="400" height="225">`
          : "";
        return `<article class="blog-card">
      <a class="blog-card-media" href="${urlOf(a, lang)}">${img}</a>
      <div class="blog-card-body">
        ${catLabel}
        <h2 class="blog-card-title"><a href="${urlOf(a, lang)}">${esc(a.titulo)}</a></h2>
        <p class="blog-card-excerpt">${esc(excerpt(a))}</p>
        <p class="blog-card-meta"><time${isoAttr(a.publicado_at)}>${fmtDate(a.publicado_at, lang)}</time></p>
      </div>
    </article>`;
      }).join("\n")
    : `<p class="blog-empty">${esc(t.empty)}${cat ? esc(t.emptyCat) : ""}.</p>`;

  const catLabelName = cat ? catName(cat, lang) : "";
  const titulo = cat ? `Blog — ${catLabelName} | Sama Forwarding` : t.titIndex;
  const desc = cat ? t.descCat(catLabelName) : t.descIndex;
  const canonical = cat ? catUrl(cat, lang) : lang === "en" ? "/en/blog/" : "/blog/";
  const alternates = cat
    ? { es: site.dominio + catUrl(cat, "es"), en: site.dominio + catUrl(cat, "en") }
    : { es: site.dominio + "/blog/", en: site.dominio + "/en/blog/" };

  const main = `
  ${breadcrumb(
    cat
      ? [{ label: t.crumbHome, href: lang === "en" ? "/en/" : "/" }, { label: t.crumbBlog, href: lang === "en" ? "/en/blog/" : "/blog/" }, { label: catLabelName }]
      : [{ label: t.crumbHome, href: lang === "en" ? "/en/" : "/" }, { label: t.crumbBlog }]
  )}
  <section class="blog-hero">
    <div class="container">
      <span class="label">${esc(t.heroLabel)}</span>
      <h1>${cat ? esc(catLabelName) : esc(t.heroH1)}</h1>
      <p>${esc(t.heroP)}</p>
    </div>
  </section>
  <section class="blog-list-wrap">
    <div class="container">
      <nav class="blog-chips" aria-label="${lang === "en" ? "Blog categories" : "Categorías del blog"}">${chips}</nav>
      <div class="blog-grid">${cards}</div>
    </div>
  </section>`;

  return layout({
    title: titulo,
    description: desc,
    canonical,
    alternates,
    bodyClass: "page-blog",
    head: await blogHead(),
    main,
    lang,
  });
}

// ---- ARTÍCULO /blog/:slug/ ----
export async function renderArticle(slug, lang = "es") {
  const t = T[lang] || T.es;
  // En /en/blog/ se busca por slug_en; si el artículo no tiene slug propio en
  // inglés, por el mismo slug que en español.
  const r = lang === "en"
    ? await query(
        `SELECT ${ART_COLS} FROM articles a
          WHERE a.estado = 'publicado' AND (a.slug_en = $1 OR a.slug = $1)
          ORDER BY (a.slug_en = $1) DESC NULLS LAST LIMIT 1`,
        [slug]
      )
    : await query(`SELECT ${ART_COLS} FROM articles a WHERE a.slug = $1 AND a.estado = 'publicado'`, [slug]);
  if (!r.rows.length) return null;
  const translated = isTranslated(r.rows[0]);
  // Sin traducción no se publica en /en/: se envía al original en español.
  if (lang === "en" && !translated) return { redirect: articleUrl(r.rows[0].slug, "es") };
  // URL EN vieja (slug en español) de un artículo con slug EN propio → 301 a la buena.
  if (lang === "en" && enSlug(r.rows[0]) !== slug) return { redirect: urlOf(r.rows[0], "en"), permanent: true };
  const a = loc(r.rows[0], lang);

  const catMap = await categoriesForArticles([a.id]);
  const acats = catMap.get(a.id) || [];

  const { rows: relRaw } = await query(
    `SELECT ${ART_COLS} FROM articles a
      WHERE a.estado = 'publicado' AND a.id <> $1${lang === "en" ? ` AND ${TRANSLATED_SQL}` : ""}
      ORDER BY a.publicado_at DESC LIMIT 3`,
    [a.id]
  );
  const related = relRaw.map((x) => loc(x, lang));

  const url = `${site.dominio}${urlOf(a, lang)}`;
  const img = a.imagen_destacada ? `${site.dominio}${a.imagen_destacada}` : `${site.dominio}/assets/img/og-default.jpg`;
  const catLinks = acats.map((c) => `<a href="${catUrl(c, lang)}" rel="category">${esc(catName(c, lang))}</a>`).join("");

  const figura = a.imagen_destacada
    ? `<figure class="art-hero-media">
        <img src="${esc(a.imagen_destacada)}" alt="${esc(a.imagen_alt || a.titulo)}" width="1200" height="675">
        ${a.imagen_caption ? `<figcaption>${esc(a.imagen_caption)}</figcaption>` : ""}
      </figure>`
    : "";

  const relatedHtml = related.length
    ? `<aside class="art-related">
        <h2>${esc(t.seguir)}</h2>
        <div class="blog-grid blog-grid--related">
          ${related.map((rel) => `<article class="blog-card">
            <a class="blog-card-media" href="${urlOf(rel, lang)}">${rel.imagen_destacada ? `<img src="${esc(rel.imagen_destacada)}" alt="${esc(rel.imagen_alt || rel.titulo)}" loading="lazy" width="400" height="225">` : ""}</a>
            <div class="blog-card-body">
              <h3 class="blog-card-title"><a href="${urlOf(rel, lang)}">${esc(rel.titulo)}</a></h3>
            </div>
          </article>`).join("")}
        </div>
      </aside>`
    : "";

  const main = `
  ${breadcrumb([
    { label: t.crumbHome, href: lang === "en" ? "/en/" : "/" },
    { label: t.crumbBlog, href: lang === "en" ? "/en/blog/" : "/blog/" },
    { label: a.titulo },
  ])}
  <article class="art">
    <div class="container art-container">
      <header class="art-head">
        ${acats.length ? `<p class="art-cats">${catLinks}</p>` : ""}
        <h1>${esc(a.titulo)}</h1>
        <div class="art-author">
          <img class="art-author-foto" src="/assets/img/equipo/andrea-vergara.jpg" alt="Andrea Vergara" width="52" height="52" loading="lazy">
          <div class="art-author-meta">
            <span class="art-author-name">${esc(a.autor || "Andrea Vergara")}</span>
            <span class="art-author-role">${esc(t.autorRol)}</span>
            <time class="art-author-date"${isoAttr(a.publicado_at)}>${fmtDate(a.publicado_at, lang)}</time>
          </div>
        </div>
      </header>
      ${figura}
      <div class="art-body rt">
        ${a.contenido_html || ""}
      </div>
      ${relatedHtml}
    </div>
  </article>`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.titulo,
    description: a.descripcion || excerpt(a),
    image: [img],
    author: {
      "@type": "Person", "@id": `${site.dominio}/nosotros/#andrea-vergara`,
      name: a.autor || "Andrea Vergara",
      jobTitle: lang === "en" ? "Managing Director" : "Directora General",
      url: `${site.dominio}${lang === "en" ? "/en/about-us/" : "/nosotros/"}`,
      sameAs: ["https://www.linkedin.com/in/andrea-vergara-carrillo-34b5aa399/"],
    },
    publisher: {
      "@type": "Organization", "@id": `${site.dominio}/#organization`, name: site.nombre,
      logo: { "@type": "ImageObject", url: `${site.dominio}/assets/img/logo-color.png` },
    },
    datePublished: a.publicado_at ? new Date(a.publicado_at).toISOString() : undefined,
    dateModified: a.updated_at ? new Date(a.updated_at).toISOString() : undefined,
    mainEntityOfPage: url,
    inLanguage: lang,
    ...(acats.length ? { articleSection: catName(acats[0], lang) } : {}),
    ...(a.keyword ? { keywords: a.keyword } : {}),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t.crumbHome, item: `${site.dominio}${lang === "en" ? "/en/" : "/"}` },
      { "@type": "ListItem", position: 2, name: t.crumbBlog, item: `${site.dominio}${lang === "en" ? "/en/blog/" : "/blog/"}` },
      { "@type": "ListItem", position: 3, name: a.titulo, item: url },
    ],
  };

  return layout({
    title: a.seoTitle || `${a.titulo} | Sama Forwarding`,
    description: a.descripcion || excerpt(a),
    canonical: urlOf(a, lang),
    // hreflang ES↔EN solo si existe la traducción (con el slug EN propio, si lo tiene).
    alternates: translated ? { es: site.dominio + urlOf(a, "es"), en: site.dominio + urlOf(a, "en") } : false,
    bodyClass: "page-articulo",
    head: await blogHead(),
    schema: [articleSchema, breadcrumbSchema],
    main,
    lang,
  });
}
