// Öffentliche Vercel-Funktion: /api/produkte – nur Produkte mit status 'verkaufen'
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const PFAD = join(dirname(fileURLToPath(import.meta.url)), "..", "products.json");

export default async function handler(req, res) {
  try {
    const alle = JSON.parse(await readFile(PFAD, "utf8"));
    // Nur fertig eingetragene Produkte: status 'verkaufen' UND ein echter http(s)-Link (keine "TODO"-Platzhalter).
    const kaufbar = alle
      .filter((p) => p.status === "verkaufen" && /^https?:\/\//i.test(p.link || ""))
      .map(({ id, name, beschreibung, zielgruppe, preis, link }) => ({ id, name, beschreibung, zielgruppe, preis, link }));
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
