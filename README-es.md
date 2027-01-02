# dsh-manuscript-check

**Lista de verificación previa al envío para manuscritos y paquetes de envío en DeepSeek Harness: secciones, declaraciones, cobertura inicial CONSORT/STROBE/PRISMA y escaneo de directorios.**

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)]()

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

![dsh-manuscript-check real tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-manuscript-check-tool-card-2026-12-13.png)

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **4,144** (2026-11-08 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-manuscript-check); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

## Descripción general

`dsh-manuscript-check` ejecuta una lista de verificación determinista previa al envío sobre borradores de manuscritos y carpetas de envío. Localiza secciones IMRaD estándar y declaraciones con rangos de caracteres exactos, comprueba la cobertura inicial de elementos **CONSORT**, **STROBE** y **PRISMA** (14–18 elementos), analiza directorios de envío en busca de cartas de presentación, figuras numeradas (señalando saltos de numeración), tablas y suplementos, y registra evidencia REP v1 opcional.

## Inicio rápido

Instala `dsh-research-core` y `dsh-manuscript-check` en tu perfil de DeepSeek Harness:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-manuscript-check
```

Ejecuta `manuscript_check` en un manuscrito `.md`/`.txt`/`.tex`, `reporting_check` para revisar varias guías a la vez y `submission_pack` para auditar una carpeta de envío antes de subirla.

## Capacidades principales

- **Verificación de manuscrito y guía única (`manuscript_check`)**: Detecta secciones estándar (título, resumen, introducción, métodos, resultados, discusión, conclusión) y declaraciones (ética, consentimiento, financiación, conflictos, disponibilidad de datos, contribuciones, registro), y evalúa `manuscript` (14 elementos, objetivo 80 %), `consort` (18 elementos, 75 %), `strobe` (16 elementos, 75 %), `prisma` (17 elementos, 75 %) o `auto`.
- **Lista plana de elementos faltantes multiguía (`reporting_check`)**: Evalúa varias guías de reporte simultáneamente y devuelve una lista plana de elementos faltantes con recomendaciones prácticas listas para pegar en una lista de verificación de envío.
- **Auditoría del directorio de envío (`submission_pack`)**: Escanea una carpeta de envío en busca de manuscrito, carta de presentación, figuras numeradas (detectando saltos como Figure 1 → Figure 3), tablas, suplementos y declaraciones, exportando informes del paquete en JSON y Markdown.

## Cómo funciona

![dsh-manuscript-check analysis and pack scan flow](docs/assets/dsh-manuscript-check-flow-v5-light.svg)

1. `manuscript_check` valida la contención de rutas dentro de `workspaceRoot` y aplica un límite de bytes previo a la lectura antes de dividir secciones y cotejar patrones de guías.
2. Los elementos coincidentes registran desplazamientos exactos de caracteres; los elementos faltantes incluyen consejos concretos de corrección y persistencia opcional de evidencia REP v1.
3. `submission_pack` inspecciona nombres de archivo en el directorio objetivo sin mover ni renombrar ningún archivo, escribiendo informes JSON y Markdown bajo `<root>`.

## Comandos, herramientas e interfaz

| Herramienta | Propósito |
| --- | --- |
| `manuscript_check` | Comprueba secciones del manuscrito, declaraciones y una guía (`manuscript`, `consort`, `strobe`, `prisma` o `auto`) |
| `reporting_check` | Evalúa varias guías de reporte a la vez y genera una lista plana de elementos faltantes |
| `submission_pack` | Escanea un directorio de envío en busca de manuscrito, carta de presentación, figuras numeradas, tablas, suplementos y declaraciones |

## Configuración

Los objetivos de cobertura, límites de caracteres, opciones de persistencia y códigos de error están documentados en [docs/configuration.md](docs/configuration.md).

## Límites de seguridad, permisos y limitaciones conocidas

- **Solo lectura sobre manuscritos y límite de bytes previo a la lectura**: Nunca modifica, convierte ni renombra archivos de envío; exige contención `realpath` y rechaza archivos sobredimensionados antes de cargarlos en memoria.
- **Presencia de palabras clave, no veredicto de cumplimiento**: Las listas de verificación iniciales (14–18 elementos) detectan presencia de palabras clave en lugar de adecuación metodológica y no sustituyen las listas certificadas CONSORT/STROBE/PRISMA ni las normas de estilo de cada revista.
- **Solo formatos de texto plano**: Acepta `.md`, `.txt` y `.tex`; extrae texto de PDF con `dsh-doc-anchor` o convierte primero archivos DOCX.

## Compatibilidad

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1` · Node.js `>=24.9.0 <25 || >=26.13.1` · OS: Windows / macOS / Linux · License: Apache-2.0
<!-- automd:compat -->

## Extensiones y uso avanzado

- **Benchmark sintético**: Ejecuta `pnpm run bench:manuscripts` contra el conjunto de datos sintético de manuscritos de `dsh-research-bench` para reproducir métricas de precisión/cobertura localmente sin acceso a la red.

## Preguntas frecuentes

**¿Una cobertura inferior al 75 % u 80 % se trata como un error?**
No. Se marca como "por debajo del objetivo" para que puedas revisar qué elementos faltantes aplican realmente al diseño de tu estudio.

**¿`submission_pack` renombra o reorganiza mis archivos de figuras?**
No. Es estrictamente de solo lectura y solo informa archivos faltantes o saltos en la numeración de figuras.

## Ecosistema e interoperabilidad

`dsh-manuscript-check` está incluido en `dsh-research-pack` y se integra con `dsh-research-core`, `dsh-doc-anchor`, `dsh-cite-verify`, `dsh-claim-verify` y `dsh-academic-workbench`. Consulta los 99 complementos en [docs/family.md](docs/family.md).

## Desarrollo y licencia

```bash
pnpm install
pnpm test
pnpm build
```

Licenciado bajo la [Licencia Apache-2.0](LICENSE). Complemento comunitario, no afiliado a DeepSeek.

<!-- automd:footer -->
