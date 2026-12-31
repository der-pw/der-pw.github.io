# Lokal mit VitePress arbeiten

Die folgenden Befehle im Root-Verzeichnis des Repositories ausführen.

## Voraussetzungen

- Node.js und npm installiert
- Repository lokal geklont

## Abhängigkeiten installieren

Beim ersten Start oder nachdem sich `package.json` beziehungsweise `package-lock.json` geändert hat:

```bash
npm install
```

## Entwicklungsserver starten

```bash
npm run docs:dev
```

Die angezeigte lokale Adresse im Browser öffnen. Änderungen an Dateien unter `docs/` werden während der Entwicklung automatisch aktualisiert. Den Server mit `Ctrl+C` beenden.

## Website für die Veröffentlichung bauen

```bash
npm run docs:build
```

Die generierten Dateien liegen anschließend unter `docs/.vitepress/dist/`. Dieser Ordner wird beim Build neu erstellt und sollte nicht manuell bearbeitet werden.

## Build lokal ansehen

Nach einem erfolgreichen Build:

```bash
npm run docs:preview
```

Die von VitePress angezeigte lokale Adresse im Browser öffnen. Den Vorschau-Server mit `Ctrl+C` beenden.

## Kurzüberblick

| Zweck | Befehl |
| --- | --- |
| Abhängigkeiten installieren | `npm install` |
| Entwicklungsserver starten | `npm run docs:dev` |
| Veröffentlichungsdateien erzeugen | `npm run docs:build` |
| Build lokal ansehen | `npm run docs:preview` |
