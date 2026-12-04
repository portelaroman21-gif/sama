/* ============================================================
   Calendario operativo del corredor 2027 (lead magnet, dic. 2026).
   - Correo de entrega al solicitante (texto del anexo 3 de Comunícalo),
     enviado desde la web (Brevo) — NO necesita meter al contacto en Mailchimp.
   - Alta en Mailchimp SOLO si marcó la casilla comercial (opcional), con la
     etiqueta «Calendario 2027». Queda inactivo hasta cargar las variables.
   Todo por variables de entorno (ver README → "Calendario 2027").
   ============================================================ */
import crypto from "node:crypto";
import { sendMail } from "./mailer.js";
import { site } from "./content/site.mjs";

export const CAL = {
  pdf: "/assets/calendario/calendario-operativo-corredor-2027.pdf",
  portada: "/assets/calendario/portada-calendario-2027.webp",
  og: "/assets/calendario/og-calendario-2027.jpg",
  gracias: "/calendario-2027/gracias/",
  diagEmail:
    "/diagnostico-logistico/?utm_source=mailchimp&utm_medium=email&utm_campaign=calendario-operativo-2027&utm_content=correo-entrega",
};

const env = (k, d = "") => (process.env[k] || "").trim() || d;
const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const primerNombre = (n = "") => String(n).trim().split(/\s+/)[0] || "";

// ---------- Correo de entrega (anexo 3) ----------
// CALENDARIO_ENVIO_WEB=0 lo apaga (p. ej. si la entrega pasa a otra herramienta).
export const entregaActiva = () => env("CALENDARIO_ENVIO_WEB", "1") !== "0";

export function correoEntrega(lead) {
  const D = site.dominio;
  const nombre = primerNombre(lead.nombre);
  const pdf = D + CAL.pdf;
  const diag = D + CAL.diagEmail;
  const pre = "Las fechas de China y México que definen tu Q1, en un solo lugar.";
  const azul = "#0E76BC";
  const boton = (href, txt) =>
    `<table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:22px 0"><tr><td style="border-radius:6px;background:${azul}">` +
    `<a href="${esc(href)}" style="display:inline-block;padding:13px 24px;font-family:Arial,Helvetica,sans-serif;font-size:15px;font-weight:bold;color:#ffffff;text-decoration:none;border-radius:6px">${esc(txt)}</a>` +
    `</td></tr></table>`;
  const p = (t) => `<p style="margin:0 0 16px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#1f2d3d">${t}</p>`;

  const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Tu Calendario operativo del corredor 2027</title></head>
<body style="margin:0;padding:0;background:#f3f6f9">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">${esc(pre)}</div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#f3f6f9"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;background:#ffffff;border-radius:8px"><tr><td style="padding:32px 32px 28px">
${p(`Hola${nombre ? ", " + esc(nombre) : ""}:`)}
${p("Gracias por pedir el Calendario operativo del corredor 2027. Aquí lo tienes:")}
${boton(pdf, "Descargar el calendario")}
${p("Te recomiendo empezar por el Año Nuevo Chino. El periodo festivo oficial será del 5 al 13 de febrero, aunque las fechas de cierre y reanudación de actividades pueden variar según cada proveedor.")}
${p("Si necesitas embarcar antes del feriado, te recomendamos confirmar desde diciembre las fechas de mercancía lista y revisar oportunamente los itinerarios y la disponibilidad de espacio marítimo.")}
${p("Una pregunta: ¿qué fecha te preocupa más para tu primer trimestre? Responde este correo y lo revisamos juntos.")}
${p("Si quieres cruzar tu plan de importaciones con estas fechas, podemos hacerlo en un Diagnóstico Logístico gratuito:")}
${boton(diag, "Agendar diagnóstico")}
${p("Saludos,")}
<p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#1f2d3d"><strong>Andrea Vergara</strong><br>Directora General<br>Sama Forwarding</p>
<p style="margin:16px 0 0"><img src="${D}/assets/calendario/logo-sama-email.png" width="140" height="49" alt="Sama Forwarding" style="display:block;border:0"></p>
</td></tr></table>
<p style="margin:16px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.5;color:#6b7a8c">Recibes este correo porque pediste el calendario en <a href="${D}/calendario-2027/" style="color:#6b7a8c">samaforwarding.com</a>. <a href="${D}/aviso-de-privacidad/" style="color:#6b7a8c">Aviso de privacidad</a>.</p>
</td></tr></table>
</body></html>`;

  const text =
    `Hola${nombre ? ", " + nombre : ""}:\n\n` +
    `Gracias por pedir el Calendario operativo del corredor 2027. Aquí lo tienes:\n${pdf}\n\n` +
    "Te recomiendo empezar por el Año Nuevo Chino. El periodo festivo oficial será del 5 al 13 de febrero, aunque las fechas de cierre y reanudación de actividades pueden variar según cada proveedor.\n\n" +
    "Si necesitas embarcar antes del feriado, te recomendamos confirmar desde diciembre las fechas de mercancía lista y revisar oportunamente los itinerarios y la disponibilidad de espacio marítimo.\n\n" +
    "Una pregunta: ¿qué fecha te preocupa más para tu primer trimestre? Responde este correo y lo revisamos juntos.\n\n" +
    `Si quieres cruzar tu plan de importaciones con estas fechas, podemos hacerlo en un Diagnóstico Logístico gratuito:\n${diag}\n\n` +
    "Saludos,\n\nAndrea Vergara\nDirectora General\nSama Forwarding\n";

  return {
    to: lead.email,
    subject: "Tu Calendario operativo del corredor 2027",
    html,
    text,
    fromName: env("CALENDARIO_FROM_NAME", "Andrea Vergara | Sama Forwarding"),
    fromEmail: env("CALENDARIO_FROM_EMAIL") || undefined, // vacío = MAIL_FROM (ya autenticado en Brevo)
    replyTo: env("CALENDARIO_REPLY_TO") || undefined, // a dónde llegan las respuestas ("Responde este correo…")
  };
}

export async function enviarEntrega(lead) {
  return sendMail(correoEntrega(lead));
}

// ---------- Mailchimp (solo quien marcó la casilla comercial) ----------
// MAILCHIMP_API_KEY (formato xxxxx-us21) + MAILCHIMP_AUDIENCE_ID. Opcionales:
// MAILCHIMP_TAG (por defecto «Calendario 2027»).
export const mailchimpActivo = () => Boolean(env("MAILCHIMP_API_KEY") && env("MAILCHIMP_AUDIENCE_ID"));

// Campos personalizados (merge fields) que se mandan. Se crean en la audiencia
// con `node scripts/mailchimp-campos.mjs` (si alguno no existe, se reintenta
// solo con nombre y apellido para no perder el alta).
export const MC_CAMPOS = [
  ["COMPANY", "Empresa", "empresa"],
  ["CARGO", "Cargo", "cargo"],
  ["DESTINO", "Destino de la carga", "destino"],
  ["IMPORTA", "Importa desde China", "importa_china"],
  ["FRECUENC", "Frecuencia de importación", "frecuencia"],
  ["MODALIDAD", "Modalidad", "modalidad"],
  ["EMBARQUE", "Embarque próximo", "embarque_proximo"],
  ["UTM_SRC", "utm_source", "utm_source"],
  ["UTM_MED", "utm_medium", "utm_medium"],
  ["UTM_CAMP", "utm_campaign", "utm_campaign"],
  ["UTM_CONT", "utm_content", "utm_content"],
];

function mcBase() {
  const key = env("MAILCHIMP_API_KEY");
  const dc = env("MAILCHIMP_SERVER") || key.split("-").pop();
  return {
    url: `https://${dc}.api.mailchimp.com/3.0/lists/${encodeURIComponent(env("MAILCHIMP_AUDIENCE_ID"))}`,
    auth: "Basic " + Buffer.from("sama:" + key).toString("base64"),
  };
}

export async function mailchimpRequest(method, path, body) {
  const { url, auth } = mcBase();
  const res = await fetch(url + path, {
    method,
    headers: { authorization: auth, "content-type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const j = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(`Mailchimp ${res.status}: ${j.title || ""} ${j.detail || ""}`.trim());
    err.mc = j;
    throw err;
  }
  return j;
}

export async function altaMailchimp(lead) {
  const email = String(lead.email).trim().toLowerCase();
  const hash = crypto.createHash("md5").update(email).digest("hex");
  const partes = String(lead.nombre || "").trim().split(/\s+/);
  const basicos = { FNAME: partes[0] || "", LNAME: partes.slice(1).join(" ") };
  const extra = Object.fromEntries(MC_CAMPOS.map(([tag, , k]) => [tag, lead[k] || ""]));
  // status_if_new: solo da de alta a los nuevos; a quien se dio de baja antes
  // NO se lo vuelve a suscribir (respeta su baja).
  const cuerpo = (merge_fields) => ({ email_address: email, status_if_new: "subscribed", merge_fields });
  try {
    await mailchimpRequest("PUT", `/members/${hash}`, cuerpo({ ...basicos, ...extra }));
  } catch (e) {
    if (!(e.mc && /merge/i.test(JSON.stringify(e.mc)))) throw e;
    await mailchimpRequest("PUT", `/members/${hash}`, cuerpo(basicos)); // faltan campos en la audiencia
  }
  await mailchimpRequest("POST", `/members/${hash}/tags`, {
    tags: [{ name: env("MAILCHIMP_TAG", "Calendario 2027"), status: "active" }],
  });
  return true;
}
