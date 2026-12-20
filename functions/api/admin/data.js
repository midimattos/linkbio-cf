import { isAdmin, json } from "../../_lib/auth.js";

export async function onRequestGet({ request, env }) {
  if (!(await isAdmin(request, env))) return json({ ok: false, error: "Não autorizado." }, 401);
  if (!env.DB) return json({ ok: false, error: "Banco D1 não conectado (binding DB)." }, 500);

  try {
    const db = env.DB;
    const [totais, porLink, porDispositivo, porMarca, porPais, porCidade, porOrigem, porDia, ultimos] =
      await db.batch([
        db.prepare(
          `SELECT
             SUM(tipo='visita') AS visitas,
             SUM(tipo='clique') AS cliques,
             COUNT(DISTINCT pais) AS paises,
             COUNT(DISTINCT ip) AS visitantes
           FROM events`
        ),
        db.prepare(
          `SELECT link AS nome, COUNT(*) AS total FROM events
           WHERE tipo='clique' AND link IS NOT NULL GROUP BY link ORDER BY total DESC LIMIT 10`
        ),
        db.prepare(
          `SELECT dispositivo AS nome, COUNT(*) AS total FROM events
           WHERE tipo='visita' GROUP BY dispositivo ORDER BY total DESC`
        ),
        db.prepare(
          `SELECT marca AS nome, COUNT(*) AS total FROM events
           WHERE tipo='visita' GROUP BY marca ORDER BY total DESC LIMIT 8`
        ),
        db.prepare(
          `SELECT COALESCE(pais,'Desconhecido') AS nome, COUNT(*) AS total FROM events
           WHERE tipo='visita' GROUP BY pais ORDER BY total DESC LIMIT 8`
        ),
        db.prepare(
          `SELECT COALESCE(cidade,'Desconhecida') AS nome, COUNT(*) AS total FROM events
           WHERE tipo='visita' GROUP BY cidade ORDER BY total DESC LIMIT 8`
        ),
        db.prepare(
          `SELECT COALESCE(NULLIF(referrer,''),'(direto)') AS nome, COUNT(*) AS total FROM events
           WHERE tipo='visita' GROUP BY 1 ORDER BY total DESC LIMIT 8`
        ),
        db.prepare(
          `SELECT date(created_at) AS nome, SUM(tipo='visita') AS visitas, SUM(tipo='clique') AS cliques
           FROM events GROUP BY date(created_at) ORDER BY nome DESC LIMIT 14`
        ),
        db.prepare(`SELECT * FROM events ORDER BY id DESC LIMIT 300`),
      ]);

    return json({
      ok: true,
      totais: totais.results[0] || {},
      porLink: porLink.results,
      porDispositivo: porDispositivo.results,
      porMarca: porMarca.results,
      porPais: porPais.results,
      porCidade: porCidade.results,
      porOrigem: porOrigem.results,
      porDia: porDia.results,
      ultimos: ultimos.results,
    });
  } catch (e) {
    return json({ ok: false, error: String(e && e.message ? e.message : e) }, 500);
  }
}
