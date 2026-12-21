<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-manuscript-check/main/docs/assets/dsh-manuscript-check-tool-card-2026-12-13.png" width="100%" alt="Cartão real do resultado de dsh-manuscript-check: a chamada reporting_check expandida na interface web do DeepSeek Harness, com os argumentos de entrada e a saída real da ferramenta">

<sub>Captura real (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): renderização da interface web do resultado de <code>reporting_check</code> — a entrada é o manuscrito sintético estilo CONSORT inline em `test/analyze-pack.spec.ts` do repositório, e a saída é a cobertura real das quatro listas (manuscript 14/14, CONSORT 18/18, STROBE 10/16, PRISMA 6/17) mais 17 itens em falta. A sessão é um fixture construído a partir da saída real da ferramenta e carregado pelo host, não um mockup.</sub>

# dsh-manuscript-check

Versão atual `0.1.16`.

**Uma lista de verificação antes da submissão — não um veredicto de conformidade.**

*Seções e declarações com localizadores de caracteres, cobertura de itens das listas iniciais CONSORT / STROBE / PRISMA (14–18 itens) e uma varredura do diretório de submissão com relatórios JSON + Markdown.*

[English](README.md) · [简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)]()

</div>

---

## O que faz

- **`manuscript_check`** — detecta título/resumo/introdução/métodos/resultados/discussão/conclusão, as declarações usuais (ética, consentimento, financiamento, conflitos, disponibilidade de dados, contribuições, registro) e verifica uma diretriz (`manuscript` por padrão, `consort`, `strobe`, `prisma`, ou `auto` pela redação). Os itens ausentes vêm com orientações; os presentes trazem o intervalo de caracteres que correspondeu.
- **`reporting_check`** — várias diretrizes de uma vez, uma lista plana de itens ausentes pronta para colar em uma lista de verificação de submissão.
- **`submission_pack`** — varre um diretório de submissão em busca de manuscrito, carta de apresentação, figuras numeradas (detecta lacunas na numeração), tabelas, suplementos e declarações; escreve um relatório do pacote em JSON + Markdown.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-manuscript-check/main/docs/assets/dsh-manuscript-check-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-manuscript-check/main/docs/assets/dsh-manuscript-check-flow-v5-light.svg" width="100%" alt="dsh-manuscript-check estrutura: o texto é dividido em seções e declarações, comparado com listas de 14–18 itens, pontuado em itens ausentes com orientações e itens presentes com localizadores de caracteres, e produz uma varredura do pacote de submissão ou evidência REP; o veredicto fica com o revisor">
</picture>

*Estrutura: analisar → verificar → registrar; `missing[]` e `analysis` são as duas saídas, a varredura do pacote escreve JSON + Markdown sob `root`, e uma correspondência de palavra-chave é presença, não suficiência. Os rótulos de token dentro do diagrama são os nomes reais de funções, ferramentas e campos, então a mesma imagem serve aos cinco idiomas.*

## O que não faz

- **Nenhum veredicto de conformidade.** A presença é detectada por padrões de palavras-chave. Uma declaração escrita com outras palavras pode escapar, e uma palavra-chave presente não significa que o conteúdo seja suficiente. O README, as descrições das ferramentas e todo relatório dizem isso.
- **Sem análise de PDF/DOCX.** Converta para `.md`/`.txt`/`.tex`, ou extraia o texto do PDF com `dsh-doc-anchor`.
- **Sem reprodução completa das diretrizes.** São listas iniciais (14–18 itens), não as listas certificadas CONSORT/STROBE/PRISMA.
- **Sem upload, sem conversão, sem renomeação.** A varredura do pacote informa; nunca move um arquivo.
- **Sem regras específicas de periódico** (limites de palavras, estilos de referência): isso pertence a um perfil de periódico, não a este plugin.

## Metas de cobertura

| Diretriz | Itens | Meta |
|---|---:|---:|
| `manuscript` (estrutura + declarações) | 14 | 80% |
| `consort` (inicial) | 18 | 75% |
| `strobe` (inicial) | 16 | 75% |
| `prisma` (inicial) | 17 | 75% |

Cobertura abaixo da meta é sinalizada como "below target"; não é um erro.

## Ferramentas

### `manuscript_check`

`{ text? | path?, guideline?, persist? }` → `{ ok, analysis, evidenceId?, recordPath? }`.
`analysis = { sections, missingCoreSections, wordCount, results[], notes }`.

### `reporting_check`

`{ text? | path?, guidelines?: string[] }` → `{ ok, analysis, missing[], evidenceId? }`.

### `submission_pack`

`{ path?, recursive? }` → `{ ok, pack, exports: {json, markdown} }`.

### Códigos de erro

`INVALID_INPUT` · `NOT_FOUND` · `PATH_ESCAPE` · `NOT_A_FILE` · `NOT_A_DIRECTORY` · `TOO_LARGE` · `UNSUPPORTED_FILE` · `STORE_ERROR`

## Compatibilidade e instalação

| | |
|---|---|
| DeepSeek Harness | **`dsh-v0.3.0-rc.4`** (verificado em 2026-12-18); peer `>=0.1.2-rc.1 <0.2.0 \|\| >=0.1.5-alpha.1 <0.2.0 \|\| >=0.1.6-0 <0.2.0 \|\| >=0.1.7-0 <0.2.0 \|\| >=0.2.0-0 <0.4.0-0 \|\| >=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0 \|\| >=0.3.0-0 <0.4.0-0` |
| Node | `^22.19.0 \|\| >=24.9.0` (testado em `24.22.1`), somente ESM |
| Peers | `@perrylink/dsh-research-core ^0.1.0`, `@deepseek-ai/cordis ^4.0.5-alpha.1 \|\| ~4.2.0-alpha.3`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 \|\| ~3.20.0-alpha.3` |
| Dependências em tempo de execução | **zero** |

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-core dsh-manuscript-check
dsh --profile <name> --dump-config | grep dsh-manuscript-check
```

## Configuração

| Chave | Padrão | Significado |
|---|---|---|
| `enabled` | `true` | `false` não monta nada |
| `root` | `.manuscript-check` | raiz de armazenamento, registros e exportações |
| `workspaceRoot` | `process.cwd()` | os caminhos do manuscrito devem resolver dentro dela |
| `maxChars` | `2000000` | limite rígido (falha; nunca trunca) |
| `persist` | `true` | armazena o texto verificado como evidência REP + registro |

## Limites de segurança

- Somente leitura sobre o manuscrito; as únicas escritas ficam sob `root`.
- Contenção de caminhos com `realpath` (fugas por links simbólicos são rejeitadas).
- O limite de caracteres falha ruidosamente em vez de truncar; um arquivo recebe um limite de bytes
  antes de ser lido, então um arquivo grande demais não pode esgotar a memória.
- PDF/DOCX são rejeitados com uma mensagem clara em vez de serem analisados de forma insegura.

## Avaliação

O hero do README é agora uma **captura real do cartão de resultado da ferramenta**, `docs/assets/dsh-manuscript-check-tool-card-2026-12-13.png`: a saída real da ferramenta foi transformada por `make-session.mjs` numa sessão fixture v4 validada pelo host, renderizada pela interface web do DSH dsh-v0.3.0-rc.1 num `DSH_HOME` isolado e capturada com Playwright (2026-12-13; este repositório não inclui `samples/quickstart`, pelo que cada captura regista a origem da sua entrada em `input_constructed`/`input_note` no `capture.json` e no `spec-<repo>.json` do lote; pipeline de captura: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md)). Os banners hero antigos gerados, o diagrama de fluxo e as imagens de demonstração permanecem em `docs/assets/` para ligações externas e continuam a ser mockups ilustrativos.

![dsh-manuscript-check benchmark: uma mockup ilustrativo (saída real renderizada) sobre 10 manuscritos sintéticos — precisão 0.9924 e revocação 0.9630 de presença, exatidão por item 0.9571, e duas das seis omissões medidas reportadas em vez de escondidas](https://raw.githubusercontent.com/PerryLink/dsh-manuscript-check/main/docs/assets/dsh-manuscript-check-demo.gif)

*Animado: o stdout real de `pnpm run bench:manuscripts` sobre o dataset congelado do `dsh-research-bench` (sem rede, saída determinística; reexecutado em 2026-11-21). As duas últimas linhas são duas das seis omissões medidas — quatro estão no manuscrito STROBE de conteúdo completo — e são reportadas, não escondidas.*

**22 testes**: divisão em seções (markdown + texto puro + markdown com título e seções em texto puro), cobertura de diretrizes (fixture completo estilo CONSORT ≥90%, itens ausentes com orientações, localizadores), detecção automática, catálogo de diretrizes, varredura de pacotes (pacote completo, lacuna de figura, declarações ausentes, não pronto sem manuscrito), runtime (validade do registro REP, diretriz automática + leitura de arquivos, rejeição de travessia/binário/tamanho excessivo incluindo um limite de bytes antes da leitura, exportações do pacote), ferramentas (esquemas, lista plana de ausentes, ramo de falha), contrato do pacote.

### Benchmark de manuscritos sintéticos

Um benchmark determinístico separado (dataset `manuscripts` v0.1.0, congelado) vive no repositório irmão `dsh-research-bench` em `data/manuscripts`; ele não é vendorizado neste pacote. Dez manuscritos sintéticos de 300–800 palavras (525–774 palavras cada; 6.361 no total) carregam **140 rótulos de item** da diretriz `manuscript` de 14 itens (135 presentes / 5 ausentes), mais um rótulo de documento para `missingCoreSections`.

Cobertura: ensaio clínico completo estilo CONSORT, ética/consentimento ausentes, disponibilidade de dados ausente, randomização/registro ausentes, resumo ausente, métodos estatísticos ausentes, coorte estilo STROBE, revisão estilo PRISMA, um título em texto puro sem markdown `#`, e um título misto chinês-inglês.

O adaptador chama `analyzeManuscript(text, [guidelineOf('manuscript')], ['manuscript'])` uma vez por manuscrito e escreve [`bench/results-manuscripts.json`](bench/results-manuscripts.json) e [`bench/results-manuscripts.md`](bench/results-manuscripts.md) (sem carimbos de tempo; reexecutar é idêntico byte a byte).

```sh
pnpm run bench:manuscripts   # builds, then reads ../dsh-research-bench/data/manuscripts (BENCH_DIR overrides)
```

| Métrica | TP | FP | FN | TN | Precisão | Revocação | F1 |
|---|---:|---:|---:|---:|---:|---:|---:|
| Presença de itens (positivo = `present`, principal) | 130 | 1 | 5 | 4 | 0.9924 | 0.9630 | 0.9774 |
| Alerta de item ausente (positivo = `missing`) | 4 | 5 | 1 | 130 | 0.4444 | 0.8000 | 0.5714 |

- Exatidão por item **0.9571** (134/140); a exatidão por documento varia de 0.7143 a 1.0000.
- Correspondência exata de `missingCoreSections` no nível do documento **10/10** (1.0000).
- Os 14 itens são exatos em 7/10 documentos.

**Omissões medidas (os rótulos não foram alterados).** Quatro das cinco omissões de presença estão no manuscrito STROBE de conteúdo completo: `funding` ("supported by"), `conflicts` ("competing financial interests"), `data` ("dataset is deposited") e `contributions` (uma linha de papéis sem "Author contributions" ou pista CRediT). A quinta é o título em texto puro: a pista de título exige `#` ou `Title:`, então uma linha de título isolada é omitida. O único falso presente é `abstract` no manuscrito sem resumo, onde "In summary" na discussão corresponde a `summary`. Como os alertas de ausência são o que o usuário usa, a linha de alertas importa: quatro itens presentes omitidos mais o título em texto puro viram cinco falsos alarmes, então a precisão dos alertas é 0.4444 mesmo com cobertura de presença alta.

**Limite do espaço de rótulos.** A diretriz `manuscript` de 14 itens não tem item de métodos estatísticos nem de randomização. `ms-0004` (sem randomização/registro) e `ms-0006` (sem métodos estatísticos) exercitam essas lacunas de conteúdo, mas só o registro ausente de `ms-0004` é pontuado; `ms-0006` tem os 14 presentes por construção. Não cite este benchmark como evidência de que essas duas lacunas são detectadas.

**Ressalva de validade.** Os dez manuscritos sintéticos e as regras de palavras-chave foram escritos pelo mesmo projeto. Isto é uma **linha de base de regressão, não uma estimativa não enviesada** da exatidão em manuscritos reais. Os rótulos são fixados pelo gerador; nenhum foi alterado depois de ver o detector.

## Limitações conhecidas (v0.1)

- Detecção por palavras-chave: outra redação → falso "missing"; palavra-chave presente → não é uma verificação de suficiência.
- Apenas pistas em inglês; manuscritos em chinês precisam de suas próprias listas de pistas.
- Sem requisitos específicos de periódico (contagem de palavras, estilo de referências, ORCID, metadados do sistema de submissão).
- A varredura do pacote é limitada em profundidade e baseada em nomes de arquivo; tabelas embutidas não são detectadas.

## Licença

Apache-2.0. Sem código de terceiros em tempo de execução.

## Família e agradecimentos

<details>
<summary>Expandir todos os plugins</summary>

| Plugin | Estado |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 CONGELADO — ver o README do repositório |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 CONGELADO — ver o README do repo |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
