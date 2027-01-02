# dsh-manuscript-check

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Vorabprüfung für Manuskripte und Einreichungspakete in DeepSeek Harness: Abschnitte, Erklärungen, Starter-Abdeckung für CONSORT/STROBE/PRISMA und Verzeichnis-Scans.**

![dsh-manuscript-check Tool-Ergebniskarte in der DeepSeek Harness Web UI](docs/assets/dsh-manuscript-check-tool-card-2026-12-13.png)

### Zuerst ausprobieren

> Führe `manuscript_check` auf `./manuscript.md` mit Richtlinie `"auto"` aus und anschließend `submission_pack` auf `./submission/`.

## Überblick

`dsh-manuscript-check` führt eine deterministische Vorabprüfung auf Manuskriptentwürfen und Einreichungsordnern aus. Es lokalisiert Standard-IMRaD-Abschnitte und Erklärungen mit exakten Zeichenbereichen, prüft Starter-Abdeckung für **CONSORT**, **STROBE** und **PRISMA** (14–18 Punkte), scannt Einreichungsverzeichnisse nach Anschreiben, nummerierten Abbildungen (inkl. Lückenerkennung), Tabellen und Supplementen und speichert optional REP-v1-Nachweise.

## Schnellstart

Installiere `dsh-research-core` und `dsh-manuscript-check` in deinem DeepSeek-Harness-Profil:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-manuscript-check
```

Teste im Chat: `Run manuscript_check on ./manuscript.md with guideline "auto", then run submission_pack on ./submission/`. Nutze `reporting_check`, um mehrere Richtlinien gleichzeitig zu prüfen.

## Kernfunktionen

- **Manuskript- & Einzelrichtlinienprüfung (`manuscript_check`)**: Erkennt Standardabschnitte (Titel, Abstract, Einleitung, Methoden, Ergebnisse, Diskussion, Fazit) sowie Erklärungen (Ethik, Einwilligung, Förderung, Interessenkonflikte, Datenverfügbarkeit, Beiträge, Registrierung) und bewertet `manuscript` (14 Punkte, Ziel 80 %), `consort` (18 Punkte, 75 %), `strobe` (16 Punkte, 75 %), `prisma` (17 Punkte, 75 %) oder `auto`.
- **Kombinierte Fehlliste mehrerer Richtlinien (`reporting_check`)**: Prüft mehrere Berichtsrichtlinien parallel und liefert eine flache Liste fehlender Punkte mit konkreten Hinweisen.
- **Einreichungsverzeichnis-Prüfung (`submission_pack`)**: Scannt einen Einreichungsordner nach Manuskript, Anschreiben, nummerierten Abbildungen (z. B. Lücke Figure 1 → Figure 3), Tabellen, Supplementen und Erklärungen und exportiert JSON- sowie Markdown-Berichte.

## Funktionsweise

![dsh-manuscript-check Analyse- und Paketscan-Ablauf](docs/assets/dsh-manuscript-check-flow-v5-light.svg)

1. `manuscript_check` prüft die Pfadbindung an `workspaceRoot` und ein Byte-Limit vor dem Einlesen, bevor Abschnitte und Muster ausgewertet werden.
2. Gefundene Punkte speichern exakte Zeichen-Offsets; fehlende Punkte enthalten konkrete Hinweise und optionale REP-v1-Persistenz.
3. `submission_pack` prüft Dateinamen im Zielordner ohne Verschieben oder Umbenennen und schreibt JSON- sowie Markdown-Berichte unter `<root>`.

## Befehle, Tools & UI

| Tool | Zweck |
| --- | --- |
| `manuscript_check` | Prüft Manuskriptabschnitte, Erklärungen und eine Richtlinie (`manuscript`, `consort`, `strobe`, `prisma` oder `auto`) |
| `reporting_check` | Bewertet mehrere Berichtsrichtlinien gleichzeitig als flache Fehlliste |
| `submission_pack` | Scannt ein Einreichungsverzeichnis nach Manuskript, Anschreiben, nummerierten Abbildungen, Tabellen, Supplementen und Erklärungen |

## Konfiguration

Abdeckungsziele, Zeichenlimits, Persistenzoptionen und Fehlercodes sind in [docs/configuration.md](docs/configuration.md) dokumentiert.

## Sicherheitsgrenzen, Berechtigungen & bekannte Einschränkungen

- **Schreibgeschützt & Byte-Limit vor dem Lesen**: Verändert, konvertiert oder benennt niemals Dateien um; erzwingt `realpath`-Bindung und lehnt zu große Dateien vor dem Laden ab.
- **Schlüsselwort-Präsenz, kein Konformitätsurteil**: Starter-Checklisten (14–18 Punkte) prüfen Stichwortpräsenz statt methodischer Güte und ersetzen keine offiziellen CONSORT-/STROBE-/PRISMA-Checklisten oder Journalvorgaben.
- **Nur Klartextformate**: Akzeptiert `.md`, `.txt` und `.tex`; extrahiere PDF-Text zuerst mit `dsh-doc-anchor` oder konvertiere DOCX vorab.

## Kompatibilität

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (angepasst an `0.4.1-alpha.1` PTC-Standardmodus) · Node.js `^24.22.3 || >=26.13.1` · OS: Windows / macOS / Linux · Lizenz: Apache-2.0

## Erweiterungen & fortgeschrittene Nutzung

- **Synthetischer Benchmark**: Führe `pnpm run bench:manuscripts` gegen den Manuskript-Datensatz aus `dsh-research-bench` aus, um Präzision und Recall offline lokal zu reproduzieren.

## FAQ

**Wird eine Abdeckung unter 75 % oder 80 % als Fehler gewertet?**
Nein. Sie wird als „unter Zielwert“ markiert, damit du prüfen kannst, welche fehlenden Punkte für dein Studiendesign tatsächlich relevant sind.

**Benennt oder sortiert `submission_pack` meine Abbildungsdateien um?**
Nein. Es arbeitet strikt schreibgeschützt und meldet lediglich fehlende Dateien oder Nummerierungslücken.

## Ökosystem & Interoperabilität

`dsh-manuscript-check` ist in `dsh-research-pack` enthalten und arbeitet mit `dsh-research-core`, `dsh-doc-anchor`, `dsh-cite-verify`, `dsh-claim-verify` und `dsh-academic-workbench` zusammen. Die gesamte Plugin-Familie findest du in [docs/family.md](docs/family.md).

## Entwicklung & Lizenz

```bash
pnpm install
pnpm test
pnpm build
```

Lizenziert unter der [Apache-2.0-Lizenz](LICENSE). Community-Plugin, nicht mit DeepSeek verbunden.
