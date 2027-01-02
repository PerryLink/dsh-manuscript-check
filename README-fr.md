# dsh-manuscript-check

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Liste de contrôle pré-soumission pour manuscrits et dossiers de soumission dans DeepSeek Harness : sections, déclarations, couverture initiale CONSORT/STROBE/PRISMA et analyse de répertoire.**

![Carte de résultat réelle dsh-manuscript-check dans DeepSeek Harness Web UI](docs/assets/dsh-manuscript-check-tool-card-2026-12-13.png)

### Essayez d'abord ceci

> Exécute `manuscript_check` sur `./manuscript.md` avec la directive `"auto"`, puis `submission_pack` sur `./submission/`.

## Présentation

`dsh-manuscript-check` exécute une liste de contrôle déterministe avant soumission sur les manuscrits et dossiers de soumission. Il repère les sections IMRaD et déclarations avec leurs plages exactes de caractères, évalue la couverture initiale **CONSORT**, **STROBE** et **PRISMA** (14–18 points), scanne le dossier de soumission (lettre d'accompagnement, figures numérotées avec détection des sauts de numérotation, tableaux et suppléments) et enregistre une preuve REP v1 optionnelle.

## Démarrage rapide

Installez `dsh-research-core` et `dsh-manuscript-check` dans votre profil DeepSeek Harness :

```bash
dsh plugin --profile <name> add dsh-research-core dsh-manuscript-check
```

Essayez dans le chat : `Run manuscript_check on ./manuscript.md with guideline "auto", then run submission_pack on ./submission/`. Utilisez `reporting_check` pour vérifier plusieurs directives à la fois.

## Fonctionnalités principales

- **Contrôle de manuscrit et directive unique (`manuscript_check`)** : détecte les sections standard (titre, résumé, introduction, méthodes, résultats, discussion, conclusion) et déclarations (éthique, consentement, financement, conflits, disponibilité des données, contributions, enregistrement), puis évalue `manuscript` (14 points, cible 80 %), `consort` (18 points, 75 %), `strobe` (16 points, 75 %), `prisma` (17 points, 75 %) ou `auto`.
- **Liste plate multi-directives (`reporting_check`)** : examine plusieurs grilles simultanément et renvoie une liste plate d'éléments manquants accompagnés de conseils prêts à coller.
- **Audit du dossier de soumission (`submission_pack`)** : scanne manuscrit, lettre d'accompagnement, figures numérotées (détectant par ex. Figure 1 → Figure 3), tableaux, suppléments et déclarations, avec export JSON et Markdown.

## Fonctionnement

![Flux d'analyse et de scan de dossier dsh-manuscript-check](docs/assets/dsh-manuscript-check-flow-v5-light.svg)

1. `manuscript_check` vérifie le confinement dans `workspaceRoot` et applique une limite d'octets avant lecture avant d'analyser sections et directives.
2. Les éléments détectés enregistrent des décalages exacts ; les manquants incluent des conseils concrets et une persistance REP v1 optionnelle.
3. `submission_pack` inspecte les noms de fichiers sans jamais déplacer ni renommer de fichier et écrit les rapports JSON et Markdown sous `<root>`.

## Commandes, outils et interface

| Outil | Rôle |
| --- | --- |
| `manuscript_check` | Vérifie sections, déclarations et une directive (`manuscript`, `consort`, `strobe`, `prisma` ou `auto`) |
| `reporting_check` | Évalue plusieurs directives à la fois et produit une liste plate des éléments manquants |
| `submission_pack` | Scanne un dossier de soumission (manuscrit, lettre, figures numérotées, tableaux, suppléments, déclarations) |

## Configuration

Les cibles de couverture, limites de caractères, options de persistance et codes d'erreur sont documentés dans [docs/configuration.md](docs/configuration.md).

## Limites de sécurité, permissions et limitations connues

- **Lecture seule et limite d'octets avant lecture** : ne modifie, ne convertit et ne renomme jamais vos fichiers ; applique le confinement `realpath` et rejette les fichiers trop volumineux avant chargement.
- **Présence de mots-clés, pas verdict de conformité** : les grilles initiales (14–18 points) vérifient la présence de mots-clés et ne remplacent pas les grilles officielles CONSORT/STROBE/PRISMA ni les instructions des revues.
- **Texte brut uniquement** : accepte `.md`, `.txt` et `.tex` ; extrayez d'abord les PDF via `dsh-doc-anchor` ou convertissez les DOCX.

## Compatibilité

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapté au mode PTC par défaut `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · OS : Windows / macOS / Linux · Licence : Apache-2.0

## Extensions et utilisation avancée

- **Benchmark synthétique** : exécutez `pnpm run bench:manuscripts` sur le jeu de manuscrits `dsh-research-bench` pour reproduire localement précision et rappel hors ligne.

## FAQ

**Une couverture inférieure à 75 % ou 80 % est-elle traitée comme une erreur ?**
Non. Elle est signalée « sous la cible » afin que vous vérifiiez quels points manquants s'appliquent réellement à votre étude.

**`submission_pack` renomme-t-il ou réorganise-t-il mes fichiers de figures ?**
Non. Il est strictement en lecture seule et signale uniquement les fichiers absents ou les sauts de numérotation.

## Écosystème et interopérabilité

`dsh-manuscript-check` est inclus dans `dsh-research-pack` et s'intègre avec `dsh-research-core`, `dsh-doc-anchor`, `dsh-cite-verify`, `dsh-claim-verify` et `dsh-academic-workbench`. Consultez toute la famille dans [docs/family.md](docs/family.md).

## Développement et licence

```bash
pnpm install
pnpm test
pnpm build
```

Distribué sous licence [Apache-2.0](LICENSE). Plugin communautaire non affilié à DeepSeek.
