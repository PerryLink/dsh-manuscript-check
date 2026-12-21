<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-manuscript-check/main/docs/assets/dsh-manuscript-check-tool-card-2026-12-13.png" width="100%" alt="Tarjeta real del resultado de dsh-manuscript-check: la llamada reporting_check expandida en la interfaz web de DeepSeek Harness, con sus argumentos de entrada y la salida real de la herramienta">

<sub>Captura real (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): representación de la interfaz web del resultado de <code>reporting_check</code> — la entrada es el manuscrito sintético estilo CONSORT inline en `test/analyze-pack.spec.ts` del repositorio, y la salida es la cobertura real de las cuatro listas (manuscript 14/14, CONSORT 18/18, STROBE 10/16, PRISMA 6/17) más 17 ítems faltantes. La sesión es un fixture construido a partir de la salida real de la herramienta y cargado por el host, no un mockup.</sub>

# dsh-manuscript-check

Versión actual `0.1.16`.

**Una lista de comprobación previa al envío — no un veredicto de cumplimiento.**

*Secciones y declaraciones con localizadores de caracteres, cobertura de ítems de las listas iniciales CONSORT / STROBE / PRISMA (14–18 ítems) y un escaneo del directorio de envío con informes JSON + Markdown.*

[English](README.md) · [简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)]()

</div>

---

## Qué hace

- **`manuscript_check`** — detecta título/resumen/introducción/métodos/resultados/discusión/conclusión, las declaraciones habituales (ética, consentimiento, financiación, conflictos, disponibilidad de datos, contribuciones, registro) y comprueba una guía (`manuscript` por defecto, `consort`, `strobe`, `prisma` o `auto` según la redacción). Los ítems ausentes vienen con consejos; los presentes llevan el rango de caracteres que coincidió.
- **`reporting_check`** — varias guías a la vez, una lista plana de ítems ausentes lista para pegar en una lista de comprobación de envío.
- **`submission_pack`** — escanea un directorio de envío en busca de manuscrito, carta de presentación, figuras numeradas (detecta huecos en la numeración), tablas, suplementos y declaraciones; escribe un informe del paquete en JSON + Markdown.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-manuscript-check/main/docs/assets/dsh-manuscript-check-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-manuscript-check/main/docs/assets/dsh-manuscript-check-flow-v5-light.svg" width="100%" alt="dsh-manuscript-check estructura: el texto se divide en secciones y declaraciones, se compara con listas de 14–18 ítems, se puntúa en ítems ausentes con consejos e ítems presentes con localizadores de caracteres, y se produce un escaneo del paquete de envío o evidencia REP; el veredicto queda en el revisor">
</picture>

*Estructura: analizar → comprobar → registrar; `missing[]` y `analysis` son las dos salidas, el escaneo del paquete escribe JSON + Markdown bajo `root`, y una coincidencia de palabra clave es presencia, no suficiencia. Las etiquetas de token dentro del diagrama son los nombres reales de funciones, herramientas y campos, así que la misma imagen sirve para los cinco idiomas.*

## Qué no hace

- **Ningún veredicto de cumplimiento.** La presencia se detecta por patrones de palabras clave. Una declaración redactada con otras palabras puede pasarse por alto, y una palabra clave presente no significa que el contenido sea suficiente. El README, las descripciones de las herramientas y todos los informes lo dicen.
- **Sin análisis de PDF/DOCX.** Convierte a `.md`/`.txt`/`.tex`, o extrae el texto del PDF con `dsh-doc-anchor`.
- **Sin reproducción completa de las guías.** Son listas iniciales (14–18 ítems), no las listas certificadas CONSORT/STROBE/PRISMA.
- **Sin subidas, sin conversión, sin renombrado.** El escaneo del paquete informa; nunca mueve un archivo.
- **Sin reglas propias de cada revista** (límites de palabras, estilos de referencia): eso pertenece a un perfil de revista, no a este plugin.

## Objetivos de cobertura

| Guía | Ítems | Objetivo |
|---|---:|---:|
| `manuscript` (estructura + declaraciones) | 14 | 80% |
| `consort` (inicial) | 18 | 75% |
| `strobe` (inicial) | 16 | 75% |
| `prisma` (inicial) | 17 | 75% |

Una cobertura por debajo del objetivo se marca como "below target"; no es un error.

## Herramientas

### `manuscript_check`

`{ text? | path?, guideline?, persist? }` → `{ ok, analysis, evidenceId?, recordPath? }`.
`analysis = { sections, missingCoreSections, wordCount, results[], notes }`.

### `reporting_check`

`{ text? | path?, guidelines?: string[] }` → `{ ok, analysis, missing[], evidenceId? }`.

### `submission_pack`

`{ path?, recursive? }` → `{ ok, pack, exports: {json, markdown} }`.

### Códigos de error

`INVALID_INPUT` · `NOT_FOUND` · `PATH_ESCAPE` · `NOT_A_FILE` · `NOT_A_DIRECTORY` · `TOO_LARGE` · `UNSUPPORTED_FILE` · `STORE_ERROR`

## Compatibilidad e instalación

| | |
|---|---|
| DeepSeek Harness | **`dsh-v0.3.0-rc.4`** (verificado 2026-12-18); peer `>=0.1.2-rc.1 <0.2.0 \|\| >=0.1.5-alpha.1 <0.2.0 \|\| >=0.1.6-0 <0.2.0 \|\| >=0.1.7-0 <0.2.0 \|\| >=0.2.0-0 <0.4.0-0 \|\| >=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0 \|\| >=0.3.0-0 <0.4.0-0` |
| Node | `^22.19.0 \|\| >=24.9.0` (probado en `24.22.1`), solo ESM |
| Peers | `@perrylink/dsh-research-core ^0.1.0`, `@deepseek-ai/cordis ^4.0.5-alpha.1 \|\| ~4.2.0-alpha.3`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 \|\| ~3.20.0-alpha.3` |
| Dependencias en tiempo de ejecución | **cero** |

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-core dsh-manuscript-check
dsh --profile <name> --dump-config | grep dsh-manuscript-check
```

## Configuración

| Clave | Valor por defecto | Significado |
|---|---|---|
| `enabled` | `true` | `false` no monta nada |
| `root` | `.manuscript-check` | raíz de almacén, registros y exportaciones |
| `workspaceRoot` | `process.cwd()` | las rutas del manuscrito deben resolverse dentro de ella |
| `maxChars` | `2000000` | tope duro (falla; nunca trunca) |
| `persist` | `true` | guarda el texto comprobado como evidencia REP + registro |

## Límites de seguridad

- Solo lectura sobre el manuscrito; las únicas escrituras van bajo `root`.
- Contención de rutas con `realpath` (se rechazan las fugas por enlaces simbólicos).
- El tope de caracteres falla de forma explícita en lugar de truncar; un archivo recibe un tope de bytes
  antes de leerse, así que un archivo demasiado grande no puede agotar la memoria.
- PDF/DOCX se rechazan con un mensaje claro en lugar de analizarse de forma insegura.

## Evaluación

El hero del README es ahora una **captura real de la tarjeta de resultado de la herramienta**, `docs/assets/dsh-manuscript-check-tool-card-2026-12-13.png`: la salida real de la herramienta se convirtió con `make-session.mjs` en una sesión fixture v4 validada por el host, la renderizó la interfaz web de DSH dsh-v0.3.0-rc.1 en un `DSH_HOME` aislado y se capturó con Playwright (2026-12-13; este repositorio no incluye `samples/quickstart`, así que cada captura registra el origen de su entrada en `input_constructed`/`input_note` dentro de `capture.json` y en el `spec-<repo>.json` del lote; tubería de captura: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md)). Los banners hero antiguos generados, el diagrama de flujo y las imágenes de demostración permanecen en `docs/assets/` para enlaces externos y siguen siendo mockups ilustrativos.

![dsh-manuscript-check benchmark: una mockup ilustrativo (salida real renderizada) sobre 10 manuscritos sintéticos — precisión 0.9924 y exhaustividad 0.9630 de presencia, exactitud por ítem 0.9571, y dos de las seis omisiones medidas reportadas en lugar de ocultarse](https://raw.githubusercontent.com/PerryLink/dsh-manuscript-check/main/docs/assets/dsh-manuscript-check-demo.gif)

*Animado: el stdout real de `pnpm run bench:manuscripts` sobre el dataset congelado de `dsh-research-bench` (sin red, salida determinista; reejecutado el 2026-11-21). Las dos últimas líneas son dos de las seis omisiones medidas — cuatro están en el manuscrito STROBE de contenido completo — y se reportan, no se ocultan.*

**22 pruebas**: división en secciones (markdown + texto plano + markdown con título y secciones en texto plano), cobertura de guías (fixture completo estilo CONSORT ≥90%, ítems ausentes con consejos, localizadores), detección automática, catálogo de guías, escaneo de paquetes (paquete completo, hueco de figura, declaraciones ausentes, no listo sin manuscrito), runtime (validez del registro REP, guía automática + lectura de archivos, rechazo de travesía/binario/tamaño excesivo incluido un tope de bytes previo a la lectura, exportaciones del paquete), herramientas (esquemas, lista plana de ausentes, rama de fallo), contrato del paquete.

### Benchmark de manuscritos sintéticos

Un benchmark determinista aparte (dataset `manuscripts` v0.1.0, congelado) vive en el repositorio hermano `dsh-research-bench` bajo `data/manuscripts`; no está vendorizado en este paquete. Diez manuscritos sintéticos de 300–800 palabras (525–774 palabras cada uno; 6.361 en total) llevan **140 etiquetas de ítem** de la guía `manuscript` de 14 ítems (135 presentes / 5 ausentes), más una etiqueta de documento para `missingCoreSections`.

Cobertura: ensayo clínico completo estilo CONSORT, ética/consentimiento ausentes, disponibilidad de datos ausente, aleatorización/registro ausentes, resumen ausente, métodos estadísticos ausentes, cohorte estilo STROBE, revisión estilo PRISMA, un título en texto plano sin markdown `#`, y un título mixto chino-inglés.

El adaptador llama a `analyzeManuscript(text, [guidelineOf('manuscript')], ['manuscript'])` una vez por manuscrito y escribe [`bench/results-manuscripts.json`](bench/results-manuscripts.json) y [`bench/results-manuscripts.md`](bench/results-manuscripts.md) (sin marcas de tiempo; reejecutar es idéntico byte a byte).

```sh
pnpm run bench:manuscripts   # builds, then reads ../dsh-research-bench/data/manuscripts (BENCH_DIR overrides)
```

| Métrica | TP | FP | FN | TN | Precisión | Exhaustividad | F1 |
|---|---:|---:|---:|---:|---:|---:|---:|
| Presencia de ítems (positivo = `present`, principal) | 130 | 1 | 5 | 4 | 0.9924 | 0.9630 | 0.9774 |
| Alerta de ítem ausente (positivo = `missing`) | 4 | 5 | 1 | 130 | 0.4444 | 0.8000 | 0.5714 |

- Exactitud por ítem **0.9571** (134/140); la exactitud por documento va de 0.7143 a 1.0000.
- Coincidencia exacta de `missingCoreSections` a nivel de documento **10/10** (1.0000).
- Los 14 ítems son exactos en 7/10 documentos.

**Omisiones medidas (las etiquetas no se cambiaron).** Cuatro de las cinco omisiones de presencia están en el manuscrito STROBE de contenido completo: `funding` ("supported by"), `conflicts` ("competing financial interests"), `data` ("dataset is deposited") y `contributions` (una línea de roles sin "Author contributions" ni pista CRediT). La quinta es el título en texto plano: la pista de título exige `#` o `Title:`, así que una línea de título suelta se omite. El único falso presente es `abstract` en el manuscrito sin resumen, donde "In summary" en la discusión coincide con `summary`. Como las alertas de ausencia son lo que el usuario usa, la fila de alertas importa: cuatro ítems presentes omitidos más el título en texto plano se convierten en cinco falsas alarmas, así que la precisión de alertas es 0.4444 aunque la cobertura de presencia sea alta.

**Límite del espacio de etiquetas.** La guía `manuscript` de 14 ítems no tiene ítem de métodos estadísticos ni de aleatorización. `ms-0004` (sin aleatorización/registro) y `ms-0006` (sin métodos estadísticos) ejercitan esos huecos de contenido, pero solo se puntúa el registro ausente de `ms-0004`; `ms-0006` es de 14 presentes por construcción. No cites este benchmark como evidencia de que esos dos huecos se detectan.

**Advertencia de validez.** Los diez manuscritos sintéticos y las reglas de palabras clave fueron escritos por el mismo proyecto. Esto es una **línea base de regresión, no una estimación insesgada** de la exactitud sobre manuscritos reales. Las etiquetas las fija el generador; ninguna se cambió después de ver el detector.

## Limitaciones conocidas (v0.1)

- Detección por palabras clave: otra redacción → falso "missing"; palabra clave presente → no es una comprobación de suficiencia.
- Solo pistas en inglés; los manuscritos en chino necesitan sus propias listas de pistas.
- Sin requisitos propios de cada revista (recuento de palabras, estilo de referencias, ORCID, metadatos del sistema de envío).
- El escaneo del paquete está limitado en profundidad y se basa en nombres de archivo; las tablas incrustadas no se detectan.

## Licencia

Apache-2.0. Sin código de terceros en tiempo de ejecución.

## Familia y agradecimientos

<details>
<summary>Desplegar todos los plugins</summary>

| Plugin | Estado |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
