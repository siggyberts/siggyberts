// Öffentliche Vercel-Funktion: /api/produkte – nur Produkte mit status 'verkaufen'
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const PFAD = join(dirname(fileURLToPath(import.meta.url)), "..", "products.json");

export default async function handler(req, res) {
  try {
    const alle = JSON.parse(await readFile(PFAD, "utf8"));
    // Gleiche Regel wie in der MarketingFlowHub-App (isComplete): status 'verkaufen' UND echter http(s)-Link
    // (keine "TODO"-Platzhalter) UND ein Preis. Unfertige Produkte bleiben unsichtbar.
    const vollstaendig = (p) =>
      p.status === "verkaufen" &&
      /^https?:\/\//i.test(String(p.link || "").trim()) &&
      Number.isFinite(p.preis) && p.preis > 0;
    const kaufbar = alle
      .filter(vollstaendig)
      .map(({ id, name, beschreibung, zielgruppe, preis, waehrung, link }) => ({
        id, name, beschreibung, zielgruppe, preis, waehrung: waehrung || "EUR", link,
      }));
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=60");
    res.end(JSON.stringify(kaufbar));
  } catch (e) {
    console.error("api/produkte:", e);
    res.statusCode = 500;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ fehler: "Produkte nicht lesbar" }));
  }
}
