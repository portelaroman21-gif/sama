/* Crea en la audiencia de Mailchimp los campos (merge fields) que manda el
   formulario del Calendario 2027. Se corre UNA vez, con las mismas variables
   que usa el sitio:
     MAILCHIMP_API_KEY=xxxx-us21 MAILCHIMP_AUDIENCE_ID=abc123 node scripts/mailchimp-campos.mjs
   Si un campo ya existe, lo deja como está. */
import { MC_CAMPOS, mailchimpActivo, mailchimpRequest } from "../src/calendario.js";

if (!mailchimpActivo()) {
  console.error("Faltan MAILCHIMP_API_KEY y/o MAILCHIMP_AUDIENCE_ID.");
  process.exit(1);
}
const { merge_fields: existentes = [] } = await mailchimpRequest("GET", "/merge-fields?count=100");
const tags = new Set(existentes.map((f) => f.tag));
for (const [tag, nombre] of MC_CAMPOS) {
  if (tags.has(tag)) { console.log(`= ${tag} ya existe`); continue; }
  await mailchimpRequest("POST", "/merge-fields", { tag, name: nombre, type: "text", required: false, public: false });
  console.log(`+ ${tag} (${nombre}) creado`);
}
console.log("Listo. La etiqueta «Calendario 2027» se crea sola con el primer contacto.");
