import { sessionToken, safeEqual, json } from "../../_lib/auth.js";

export async function onRequestPost({ request, env }) {
  if (!env.ADMIN_PASSWORD) {
    return json({ ok: false, error: "ADMIN_PASSWORD não está configurada no Cloudflare." }, 500);
  }

  let body = {};
  try {
    body = await request.json();
  } catch {}

  const pwd = typeof body.password === "string" ? body.password : "";
  const ok = safeEqual(await sessionToken(pwd), await sessionToken(env.ADMIN_PASSWORD));
  if (!ok) return json({ ok: false, error: "Senha incorreta." }, 401);

  const token = await sessionToken(env.ADMIN_PASSWORD);
  const secure = new URL(request.url).protocol === "https:" ? " Secure;" : "";
  return json({ ok: true }, 200, {
    "Set-Cookie": `admin_session=${token}; HttpOnly;${secure} SameSite=Lax; Path=/; Max-Age=604800`,
  });
}
