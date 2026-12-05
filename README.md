# siggyberts – SYBS Produktkatalog (MCP-Server)

Kleiner MCP-Server für die Marketing-Bots von MarketingFlowHub. Er liefert den Produktkatalog von Siggy-Berts (SYBS).

- Adresse: `https://siggyberts.vercel.app/mcp`
- Anmeldung: Header `Authorization: Bearer <Token>`

## Katalog ändern

Die Produkte stehen in `products.json`. Dort Name, Beschreibung, Preis, Link und Status ändern und speichern ("Commit changes"). Ist das Repository mit Vercel verbunden, wird danach automatisch neu veröffentlicht.

- `status: "verkaufen"` – die Bots dürfen das Produkt bewerben
- `status: "nicht_verkaufen"` – die Bots lassen es weg

## Werkzeuge

| Werkzeug | Zweck |
|---|---|
| `produkte_auflisten` | alle Produkte, optional nur verkäufliche |
| `produkt_abrufen` | ein Produkt per `id` |
| `produkt_hinzufuegen` | auf Vercel schreibgeschützt, Produkte stattdessen in `products.json` eintragen |

### Einstellungen für `produkt_hinzufuegen`

| Variable | Wirkung |
|---|---|
| `LAENGE_PROZENT` | Verschiebt alle Textlimits (Basis: Name 80, Beschreibung 500, Zielgruppe 200, Link 300 Zeichen). Standard `30` = +30 %, `0` = Basiswerte, `-20` = kürzer (erlaubt: -50 bis 300). Wirkt nach einem Neustart. |

Felder je Produkt in `products.json`: `id`, `name`, `beschreibung`, `zielgruppe`, `preis` (Zahl oder `null`), `waehrung` (3-Buchstaben-Code, Standard `EUR`), `link`, `status`.

## Sicherheit

Das Token steht **nicht** in diesem Repository. Es liegt nur bei Vercel in der Variable `MCP_TOKEN`. Ohne gesetztes Token lehnt der Server jede Anfrage ab. Niemals Tokens oder API-Keys in eine Datei hier schreiben.

## Webseite

- `/` – die Next.js-Seite zeigt den ganzen Produktkatalog (auch Produkte "In Entwicklung") und bindet Vercel Speed Insights ein.
- `/ring` – zeigt Menü und kaufbare Produkte als drehbaren Kreis. Die Produkte kommen von `/api/produkte` (öffentlich). Dort erscheint ein Produkt nur, wenn `status` = `verkaufen`, der `link` mit `http(s)://` beginnt **und** ein `preis` über 0 eingetragen ist – dieselbe Regel wie in der MarketingFlowHub-App. Unfertige Produkte bleiben dort unsichtbar; der MCP-Server (`/mcp`) liefert weiterhin alle.

```
npm install
npm run dev
```

## MCP-Server lokal starten

```
npm install
MCP_TOKEN=einpasswort node server.mjs --http
```
