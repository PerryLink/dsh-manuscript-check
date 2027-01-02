# dsh-manuscript-check

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**DeepSeek Harness 向けの投稿前原稿・提出パックチェックリスト：構成セクション、各種宣言、CONSORT／STROBE／PRISMA スターター網羅率、提出フォルダスキャン。**

![dsh-manuscript-check ツール結果カード](docs/assets/dsh-manuscript-check-tool-card-2026-12-13.png)

### まず試してみる

> `./manuscript.md` に対してガイドライン `"auto"` で `manuscript_check` を実行し、続けて `./submission/` に対して `submission_pack` を実行して。

## 概要

`dsh-manuscript-check` は、投稿前の原稿ドラフトと提出フォルダに対する決定論的チェックリストを実行します。標準 IMRaD セクションと各種宣言を正確な文字位置で特定し、**CONSORT**・**STROBE**・**PRISMA** のスターター項目網羅率（14〜18 項目）を確認、提出フォルダ内のカバーレター・連番図表（欠番検出含む）・表・補足資料をスキャンし、任意の REP v1 証跡を保存します。

## クイックスタート

DeepSeek Harness プロファイルに `dsh-research-core` と `dsh-manuscript-check` をインストールします。

```bash
dsh plugin --profile <name> add dsh-research-core dsh-manuscript-check
```

チャットで `Run manuscript_check on ./manuscript.md with guideline "auto", then run submission_pack on ./submission/` のように試してください。複数ガイドラインを同時点検する場合は `reporting_check` を使用します。

## 主な機能

- **原稿・単一ガイドライン点検（`manuscript_check`）**：標準セクション（題目、要旨、序論、方法、結果、考察、結論）と宣言（倫理、同意、資金、利益相反、データ公開、貢献、登録）を検出し、`manuscript`（14 項目、目標 80%）、`consort`（18 項目、75%）、`strobe`（16 項目、75%）、`prisma`（17 項目、75%）、または `auto` を評価します。
- **複数ガイドライン統合不足リスト（`reporting_check`）**：複数の報告ガイドラインを同時に確認し、提出チェックリストにそのまま貼れるフラットな不足項目一覧と改善助言を返します。
- **提出ディレクトリ監査（`submission_pack`）**：原稿、カバーレター、連番図（Figure 1 → Figure 3 などの欠番検出）、表、補足資料、宣言をスキャンし、JSON と Markdown レポートを出力します。

## 動作の仕組み

![dsh-manuscript-check 解析と提出パックスキャンフロー](docs/assets/dsh-manuscript-check-flow-v5-light.svg)

1. `manuscript_check` は `workspaceRoot` 内のパス境界と読み込み前バイト上限を検証してからセクション分割とパターン照合を行います。
2. 一致項目は正確な文字オフセットを記録し、不足項目には具体的な修正助言と任意の REP v1 証跡保存を付与します。
3. `submission_pack` はファイルを移動・改名せずファイル名のみを検査し、`<root>` 配下に JSON と Markdown レポートを書き出します。

## コマンド・ツール・UI

| ツール | 用途 |
| --- | --- |
| `manuscript_check` | 原稿セクション、宣言、単一ガイドライン（`manuscript`/`consort`/`strobe`/`prisma`/`auto`）を点検 |
| `reporting_check` | 複数の報告ガイドラインを一括評価しフラットな不足リストを出力 |
| `submission_pack` | 提出ディレクトリの原稿・カバーレター・連番図・表・補足資料・宣言をスキャン |

## 設定

網羅率目標、文字数上限、永続化オプション、エラーコードは [docs/configuration.md](docs/configuration.md) を参照してください。

## セキュリティ境界・権限・既知の制限

- **原稿読み取り専用と読み込み前バイト上限**：提出ファイルを変更・変換・改名しません。`realpath` 境界を強制し、上限超過ファイルはメモリ読み込み前に拒否します。
- **キーワード検出であり準拠判定ではない**：スターターチェックリスト（14〜18 項目）は方法論的妥当性を判定するものではなく、公式 CONSORT／STROBE／PRISMA チェックリストや投稿規定の代替ではありません。
- **プレーンテキスト専用**：`.md`・`.txt`・`.tex` に対応します。PDF は `dsh-doc-anchor` で抽出し、DOCX は事前に変換してください。

## 互換性

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` PTC 既定モード対応）· Node.js `^24.22.3 || >=26.13.1` · OS: Windows / macOS / Linux · ライセンス: Apache-2.0

## 拡張と高度な使い方

- **合成ベンチマーク**：連携する `dsh-research-bench` の原稿データセットに対し `pnpm run bench:manuscripts` を実行し、オフラインで適合率・再現率を再現できます。

## よくある質問

**網羅率が 75% または 80% 未満だとエラーになりますか？**
いいえ。「目標未満」として表示されるため、自身の研究デザインに該当する不足項目だけを確認できます。

**`submission_pack` は図ファイルの改名や再配置を行いますか？**
いいえ。厳密に読み取り専用で、不足ファイルや図番号の欠番を報告するだけです。

## エコシステムと相互運用性

`dsh-manuscript-check` は `dsh-research-pack` に同梱され、`dsh-research-core`、`dsh-doc-anchor`、`dsh-cite-verify`、`dsh-claim-verify`、`dsh-academic-workbench` と連携します。全プラグイン一覧は [docs/family.md](docs/family.md) をご覧ください。

## 開発とライセンス

```bash
pnpm install
pnpm test
pnpm build
```

[Apache-2.0 License](LICENSE) の下で公開されています。コミュニティプラグインであり、DeepSeek とは公式な関係はありません。
