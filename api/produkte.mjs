// Öffentliche Vercel-Funktion: /api/produkte – nur Produkte mit status 'verkaufen'
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const PFAD = join(dirname(fileURLToPath(import.meta.url)), "..", "products.json");

export default async function handler(req, res) {
  try {
    const alle = JSON.parse(await readFile(PFAD, "utf8"));
    const kaufbar = alle
      .filter((p) => p.status === "verkaufen")
      .map(({ id, name, beschreibung, zielgruppe, preis, link }) => ({ id, name, beschreibung, zielgruppe, preis, link }));
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=60");
    res.end(JSON.stringify(kaufbar));
  } catch {
    res.statusCode = 500;
    res.end(JSON.stringify({ fehler: "Produkte nicht lesbar" }));
  }
}
