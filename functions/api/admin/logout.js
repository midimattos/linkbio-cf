import { json } from "../../_lib/auth.js";

export async function onRequestPost() {
  return json({ ok: true }, 200, {
    "Set-Cookie": "admin_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0",
  });
}
