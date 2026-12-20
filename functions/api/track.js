import { parseUA } from "../_lib/ua.js";
import { json } from "../_lib/auth.js";

const cut = (v, n = 200) => (typeof v === "string" && v ? v.slice(0, n) : null);

export async function onRequestPost({ request, env }) {
  if (!env.DB) return json({ ok: false, error: "Banco D1 não conectado (binding DB)." }, 500);

  let body = {};
  try {
    body = await request.json();
  } catch {}

  const ua = request.headers.get("user-agent") || "";
  const info = parseUA(ua);
  // O Cloudflare já informa a localização aproximada de cada visitante.
  const cf = request.cf || {};

  try {
    await env.DB.prepare(
      `INSERT INTO events
        (tipo, link, dispositivo, so, navegador, marca, idioma, fuso, tela, referrer, ip, cidade, regiao, pais, provedor)
       VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15)`
    )
      .bind(
        body.tipo === "clique" ? "clique" : "visita",
        cut(body.link, 100),
        info.dispositivo,
        info.so,
        info.navegador,
        info.marca,
        cut(body.idioma, 20) || cut((request.headers.get("accept-language") || "").split(",")[0], 20),
        cut(body.fuso, 60) || cut(cf.timezone, 60),
        cut(body.tela, 20),
        cut(body.referrer, 300),
        request.headers.get("cf-connecting-ip"),
        cut(cf.city, 100),
        cut(cf.region, 100),
        cut(cf.country, 10),
        cut(cf.asOrganization, 100)
      )
      .run();
  } catch (e) {
    return json({ ok: false, error: String(e && e.message ? e.message : e) }, 500);
  }

  return json({ ok: true });
}
