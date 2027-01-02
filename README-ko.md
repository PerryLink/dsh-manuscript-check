# dsh-manuscript-check

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**DeepSeek Harness용 투고 전 원고·제출 패키지 체크리스트: 섹션, 선언문, CONSORT/STROBE/PRISMA 스타터 커버리지 및 디렉터리 스캔.**

![dsh-manuscript-check 도구 결과 카드](docs/assets/dsh-manuscript-check-tool-card-2026-12-13.png)

### 먼저 시도해 보기

> `./manuscript.md`에 가이드라인 `"auto"`로 `manuscript_check`를 실행한 뒤 `./submission/`에 `submission_pack`을 실행해 줘.

## 개요

`dsh-manuscript-check`는 투고 전 원고 초안과 제출 폴더에 대해 결정론적 체크리스트를 실행합니다. 표준 IMRaD 섹션과 선언문을 정확한 문자 범위로 탐지하고, 스타터 **CONSORT**, **STROBE**, **PRISMA** 항목 커버리지(14–18개 항목)를 확인하며, 제출 디렉터리에서 커버 레터, 번호가 매겨진 그림(번호 누락 탐지), 표, 보충 자료를 스캔하고 선택적 REP v1 증거를 기록합니다.

## 빠른 시작

DeepSeek Harness 프로필에 `dsh-research-core`와 `dsh-manuscript-check`를 설치합니다.

```bash
dsh plugin --profile <name> add dsh-research-core dsh-manuscript-check
```

채팅에서 `Run manuscript_check on ./manuscript.md with guideline "auto", then run submission_pack on ./submission/`처럼 시도해 보세요. 여러 가이드라인을 한 번에 점검할 때는 `reporting_check`를 사용합니다.

## 핵심 기능

- **원고 및 단일 가이드라인 점검(`manuscript_check`)**: 표준 섹션(제목, 초록, 서론, 방법, 결과, 고찰, 결론)과 선언문(윤리, 동의, 연구비, 이해충돌, 데이터 가용성, 기여도, 등록)을 탐지하고 `manuscript`(14개 항목, 목표 80%), `consort`(18개, 75%), `strobe`(16개, 75%), `prisma`(17개, 75%) 또는 `auto`를 평가합니다.
- **다중 가이드라인 평면 누락 목록(`reporting_check`)**: 여러 보고 가이드라인을 동시에 점검해 투고 체크리스트에 바로 붙여넣을 수 있는 누락 항목과 보완 조언을 반환합니다.
- **제출 디렉터리 감사(`submission_pack`)**: 원고, 커버 레터, 번호 매긴 그림(예: Figure 1 → Figure 3 누락 탐지), 표, 보충 자료, 선언문을 스캔해 JSON과 Markdown 보고서를 내보냅니다.

## 동작 방식

![dsh-manuscript-check 분석 및 제출 팩 스캔 흐름](docs/assets/dsh-manuscript-check-flow-v5-light.svg)

1. `manuscript_check`가 `workspaceRoot` 내부 경로 포함 여부와 읽기 전 바이트 상한을 검증한 뒤 섹션을 분할하고 패턴을 매칭합니다.
2. 일치 항목은 정확한 문자 오프셋을 기록하며, 누락 항목은 구체적 수정 조언과 선택적 REP v1 증거 저장을 제공합니다.
3. `submission_pack`은 파일을 이동하거나 이름을 바꾸지 않고 파일명만 검사해 `<root>` 아래에 JSON과 Markdown 보고서를 작성합니다.

## 명령, 도구 및 UI

| 도구 | 용도 |
| --- | --- |
| `manuscript_check` | 원고 섹션, 선언문 및 단일 가이드라인(`manuscript`, `consort`, `strobe`, `prisma`, `auto`) 점검 |
| `reporting_check` | 여러 보고 가이드라인을 동시 평가해 평면 누락 체크리스트 출력 |
| `submission_pack` | 제출 디렉터리의 원고, 커버 레터, 번호 그림, 표, 보충 자료, 선언문 스캔 |

## 설정

커버리지 목표, 문자 수 상한, 저장 옵션 및 오류 코드는 [docs/configuration.md](docs/configuration.md)에 문서화되어 있습니다.

## 보안 경계, 권한 및 알려진 제한 사항

- **원고 읽기 전용 및 읽기 전 바이트 상한**: 제출 파일을 수정·변환·이름 변경하지 않으며 `realpath` 경계를 강제하고 초과 크기 파일은 메모리 로드 전에 거부합니다.
- **준수 판정이 아닌 키워드 존재 여부**: 스타터 체크리스트(14–18개 항목)는 방법론적 적정성이 아니라 키워드 존재를 탐지하며 공식 CONSORT/STROBE/PRISMA 체크리스트나 학술지 투고 규정을 대체하지 않습니다.
- **평문 텍스트 형식 전용**: `.md`, `.txt`, `.tex`를 지원하며 PDF는 `dsh-doc-anchor`로 추출하거나 DOCX를 먼저 변환해야 합니다.

## 호환성

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`(`0.4.1-alpha.1` PTC 기본 모드 호환) · Node.js `^24.22.3 || >=26.13.1` · OS: Windows / macOS / Linux · 라이선스: Apache-2.0

## 확장 및 고급 사용법

- **합성 벤치마크**: `dsh-research-bench` 원고 데이터셋에 대해 `pnpm run bench:manuscripts`를 실행해 네트워크 없이 로컬에서 정밀도/재현율을 재현할 수 있습니다.

## 자주 묻는 질문

**커버리지가 75% 또는 80% 미만이면 오류로 처리되나요?**
아니요. "목표 미만"으로 표시되므로 연구 설계에 실제로 해당하는 누락 항목만 검토할 수 있습니다.

**`submission_pack`이 그림 파일 이름을 바꾸거나 정리하나요?**
아니요. 엄격히 읽기 전용이며 누락된 파일이나 그림 번호 격차만 보고합니다.

## 생태계 및 상호운용성

`dsh-manuscript-check`는 `dsh-research-pack`에 포함되며 `dsh-research-core`, `dsh-doc-anchor`, `dsh-cite-verify`, `dsh-claim-verify`, `dsh-academic-workbench`와 연동됩니다. 전체 플러그인 패밀리는 [docs/family.md](docs/family.md)를 참고하세요.

## 개발 및 라이선스

```bash
pnpm install
pnpm test
pnpm build
```

[Apache-2.0 License](LICENSE)로 배포됩니다. 커뮤니티 플러그인이며 DeepSeek과 공식 제휴 관계가 없습니다.
