import { describe, expect, it } from 'vitest';
import {
  checkIcmjeCopeAiDisclosure,
  scanZhDeclarationClues,
  scanPreExportPiiAndSecrets,
} from '../src/v2-zh-ai-disclosure.js';

describe('dsh-manuscript-check v2 zh clues, ICMJE/COPE AI disclosure, and PII scan', () => {
  it('detects ICMJE/COPE generative AI disclosure in English and Chinese', () => {
    expect(checkIcmjeCopeAiDisclosure('We used Generative AI for grammar editing.').present).toBe(true);
    expect(checkIcmjeCopeAiDisclosure('本研究在润色阶段使用了大语言模型辅助。').present).toBe(true);
    expect(checkIcmjeCopeAiDisclosure('Methods: randomized controlled trial.').present).toBe(false);
  });

  it('matches Chinese declaration clues and flags leaked secrets/PII before export', () => {
    const zh = scanZhDeclarationClues('本研究经伦理委员会批准，获国家自然科学基金资助，作者声明无利益冲突。');
    expect(zh.ethics).toBe(true);
    expect(zh.funding).toBe(true);
    expect(zh.conflict).toBe(true);
    expect(zh.dataAvailability).toBe(false);

    const pii = scanPreExportPiiAndSecrets('key=sk-1234567890abcdefghijklmno');
    expect(pii.clean).toBe(false);
    expect(pii.findings).toContain('api_key');
  });
});
