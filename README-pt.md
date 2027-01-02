# dsh-manuscript-check

**Checklist pré-submissão de manuscritos e pacotes de submissão para DeepSeek Harness: seções, declarações, cobertura inicial CONSORT/STROBE/PRISMA e varredura de diretórios.**

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)]()

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

![dsh-manuscript-check real tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-manuscript-check-tool-card-2026-12-13.png)

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **4,144** (2026-11-08 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-manuscript-check); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

## Visão geral

`dsh-manuscript-check` executa um checklist determinístico pré-submissão em rascunhos de manuscritos e pastas de submissão. Ele localiza seções IMRaD padrão e declarações com intervalos exatos de caracteres, verifica cobertura inicial de itens **CONSORT**, **STROBE** e **PRISMA** (14–18 itens), varre diretórios de submissão em busca de cartas de apresentação, figuras numeradas (sinalizando lacunas na numeração), tabelas e suplementos, e registra evidências REP v1 opcionais.

## Início rápido

Instale `dsh-research-core` e `dsh-manuscript-check` no seu perfil DeepSeek Harness:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-manuscript-check
```

Execute `manuscript_check` em um manuscrito `.md`/`.txt`/`.tex`, `reporting_check` para verificar várias diretrizes de uma vez e `submission_pack` para auditar uma pasta de submissão antes do envio.

## Recursos principais

- **Verificação de manuscrito e diretriz única (`manuscript_check`)**: Detecta seções padrão (título, resumo, introdução, métodos, resultados, discussão, conclusão) e declarações (ética, consentimento, financiamento, conflitos, disponibilidade de dados, contribuições, registro), avaliando então `manuscript` (14 itens, meta 80%), `consort` (18 itens, 75%), `strobe` (16 itens, 75%), `prisma` (17 itens, 75%) ou `auto`.
- **Lista plana de itens ausentes multidiretriz (`reporting_check`)**: Avalia várias diretrizes de relato simultaneamente e retorna uma lista plana de itens ausentes com orientações práticas prontas para colar em um checklist de submissão.
- **Auditoria do diretório de submissão (`submission_pack`)**: Varre uma pasta de submissão em busca de manuscrito, carta de apresentação, figuras numeradas (detectando lacunas como Figure 1 → Figure 3), tabelas, suplementos e declarações, exportando relatórios do pacote em JSON e Markdown.

## Como funciona

![dsh-manuscript-check analysis and pack scan flow](docs/assets/dsh-manuscript-check-flow-v5-light.svg)

1. `manuscript_check` valida a contenção de caminho dentro de `workspaceRoot` e impõe um limite de bytes antes da leitura antes de dividir seções e combinar padrões de diretrizes.
2. Itens correspondentes registram deslocamentos exatos de caracteres; itens ausentes carregam orientações concretas de correção e persistência opcional de evidência REP v1.
3. `submission_pack` inspeciona nomes de arquivos no diretório alvo sem mover nem renomear nenhum arquivo, gravando relatórios JSON e Markdown em `<root>`.

## Comandos, ferramentas e interface

| Ferramenta | Finalidade |
| --- | --- |
| `manuscript_check` | Verifica seções do manuscrito, declarações e uma diretriz (`manuscript`, `consort`, `strobe`, `prisma` ou `auto`) |
| `reporting_check` | Avalia várias diretrizes de relato de uma só vez e gera uma lista plana de itens ausentes |
| `submission_pack` | Varre um diretório de submissão em busca de manuscrito, carta de apresentação, figuras numeradas, tabelas, suplementos e declarações |

## Configuração

Metas de cobertura, limites de caracteres, opções de persistência e códigos de erro estão documentados em [docs/configuration.md](docs/configuration.md).

## Limites de segurança, permissões e limitações conhecidas

- **Somente leitura em manuscritos e limite de bytes pré-leitura**: Nunca modifica, converte ou renomeia arquivos de submissão; impõe contenção `realpath` e rejeita arquivos acima do limite antes de carregar em memória.
- **Presença de palavras-chave, não veredito de conformidade**: Checklists iniciais (14–18 itens) detectam presença de palavras-chave em vez de adequação metodológica e não substituem checklists certificados CONSORT/STROBE/PRISMA nem regras de estilo específicas de periódicos.
- **Apenas formatos de texto simples**: Aceita `.md`, `.txt` e `.tex`; extraia texto de PDF com `dsh-doc-anchor` ou converta DOCX antes.

## Compatibilidade

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1` · Node.js `>=24.9.0 <25 || >=26.13.1` · OS: Windows / macOS / Linux · License: Apache-2.0
<!-- automd:compat -->

## Extensões e uso avançado

- **Benchmark sintético**: Execute `pnpm run bench:manuscripts` contra o conjunto de dados de manuscritos do `dsh-research-bench` para reproduzir métricas de precisão/revocação localmente sem acesso à rede.

## Perguntas frequentes

**Cobertura abaixo de 75% ou 80% é tratada como erro?**
Não. Ela é sinalizada como "abaixo da meta" para que você possa revisar quais itens ausentes realmente se aplicam ao desenho do seu estudo.

**`submission_pack` renomeia ou reorganiza meus arquivos de figuras?**
Não. Ele é estritamente somente leitura e relata apenas arquivos ausentes ou lacunas na numeração de figuras.

## Ecossistema e interoperabilidade

`dsh-manuscript-check` está incluído em `dsh-research-pack` e integra-se com `dsh-research-core`, `dsh-doc-anchor`, `dsh-cite-verify`, `dsh-claim-verify` e `dsh-academic-workbench`. Veja todos os 99 plugins em [docs/family.md](docs/family.md).

## Desenvolvimento e licença

```bash
pnpm install
pnpm test
pnpm build
```

Licenciado sob a [Licença Apache-2.0](LICENSE). Plugin comunitário, não afiliado à DeepSeek.

<!-- automd:footer -->
