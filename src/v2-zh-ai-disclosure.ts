export interface AiDisclosureCheckResult {
  present: boolean;
  standard: 'ICMJE/COPE';
  matchedClues: string[];
}

const AI_DISCLOSURE_CLUES = [
  /generative\s+ai|large\s+language\s+model|llm\s+assistance|chatgpt|deepseek|claude/i,
  /生成式人工智能|大语言模型|人工智能辅助写作|AI\s*使用声明|AI\s*披露/,
];

const ZH_MANUSCRIPT_CLUES: Record<string, RegExp> = {
  ethics: /伦理委员会|伦理审查|知情同意/,
  funding: /基金资助|国家自然科学基金|资助项目/,
  conflict: /利益冲突|无利益冲突/,
  dataAvailability: /数据可用性|数据共享|开源代码/,
};

const PII_OR_SECRET_PATTERNS = [
  { kind: 'api_key', re: /\b(?:sk-[a-zA-Z0-9]{20,}|ghp_[a-zA-Z0-9]{20,}|AKIA[0-9A-Z]{16})\b/ },
  { kind: 'cn_id_card', re: /\b[1-9]\d{5}(?:19|20)\d{2}(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])\d{3}[\dXx]\b/ },
];

/**
 * Checks for mandatory ICMJE / COPE generative AI disclosure statements in English or Chinese.
 */
export function checkIcmjeCopeAiDisclosure(text: string): AiDisclosureCheckResult {
  const matchedClues: string[] = [];
  for (const re of AI_DISCLOSURE_CLUES) {
    const m = re.exec(text);
    if (m) matchedClues.push(m[0]);
  }
  return {
    present: matchedClues.length > 0,
    standard: 'ICMJE/COPE',
    matchedClues,
  };
}

/**
 * Checks Chinese declaration clues (ethics, funding, conflict, data availability).
 */
export function scanZhDeclarationClues(text: string): Record<string, boolean> {
  const result: Record<string, boolean> = {};
  for (const [key, re] of Object.entries(ZH_MANUSCRIPT_CLUES)) {
    result[key] = re.test(text);
  }
  return result;
}

/**
 * Pre-export PII & secret scan to prevent accidental leakage in submission packs.
 */
export function scanPreExportPiiAndSecrets(text: string): { clean: boolean; findings: string[] } {
  const findings: string[] = [];
  for (const p of PII_OR_SECRET_PATTERNS) {
    if (p.re.test(text)) findings.push(p.kind);
  }
  return { clean: findings.length === 0, findings };
}
