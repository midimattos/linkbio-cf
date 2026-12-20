import { isAdmin, json } from "../../_lib/auth.js";

export async function onRequestPost({ request, env }) {
  if (!(await isAdmin(request, env))) return json({ ok: false, error: "Não autorizado." }, 401);
  if (!env.DB) return json({ ok: false, error: "Banco D1 não conectado (binding DB)." }, 500);

  try {
    await env.DB.prepare("DELETE FROM events").run();
    return json({ ok: true });
  } catch (e) {
    return json({ ok: false, error: String(e && e.message ? e.message : e) }, 500);
  }
}
