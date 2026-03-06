import { Step } from '../types';

export function getKMPSteps(text: string, pattern: string, lang: 'en' | 'zh' = 'zh'): Step[] {
  const steps: Step[] = [];
  const n = text.length;
  const m = pattern.length;

  const desc = (en: string, zh: string) => lang === 'zh' ? zh : en;

  if (m === 0) return [{ 
    description: desc('Pattern is empty.', '模式串为空。'), 
    state: { i: 0, j: 0, lps: [] } 
  }];

  // Compute LPS array
  const lps = new Array(m).fill(0);
  let len = 0;
  let i = 1;
  
  steps.push({
    description: desc(
      'Starting to compute the Longest Proper Prefix which is also Suffix (LPS) array for the pattern.',
      '开始计算模式串的最长相等前后缀 (LPS) 数组。'
    ),
    state: { lps: [...lps], pattern, text, i: 0, j: 0, phase: 'LPS' }
  });

  while (i < m) {
    if (pattern[i] === pattern[len]) {
      len++;
      lps[i] = len;
      steps.push({
        description: desc(
          `Pattern[${i}] matches Pattern[${len - 1}]. LPS[${i}] = ${len}`,
          `模式串[${i}] 与 模式串[${len - 1}] 匹配。LPS[${i}] = ${len}`
        ),
        state: { lps: [...lps], pattern, text, i, len, phase: 'LPS' },
        compareIndices: [i, len - 1]
      });
      i++;
    } else {
      if (len !== 0) {
        const oldLen = len;
        len = lps[len - 1];
        steps.push({
          description: desc(
            `Pattern[${i}] does not match Pattern[${oldLen}]. Backtracking len to LPS[${oldLen - 1}] = ${len}`,
            `模式串[${i}] 与 模式串[${oldLen}] 不匹配。将长度回溯到 LPS[${oldLen - 1}] = ${len}`
          ),
          state: { lps: [...lps], pattern, text, i, len, phase: 'LPS' },
          compareIndices: [i, oldLen]
        });
      } else {
        lps[i] = 0;
        steps.push({
          description: desc(
            `Pattern[${i}] does not match Pattern[0] and len is 0. LPS[${i}] = 0`,
            `模式串[${i}] 与 模式串[0] 不匹配且长度为 0。LPS[${i}] = 0`
          ),
          state: { lps: [...lps], pattern, text, i, len, phase: 'LPS' },
          compareIndices: [i, 0]
        });
        i++;
      }
    }
  }

  steps.push({
    description: desc('LPS array computation finished. Starting search phase.', 'LPS 数组计算完成。开始搜索阶段。'),
    state: { lps: [...lps], pattern, text, i: 0, j: 0, phase: 'SEARCH' }
  });

  // Search phase
  let txtIdx = 0;
  let patIdx = 0;
  const foundIndices: number[] = [];

  while (txtIdx < n) {
    steps.push({
      description: desc(
        `Comparing Text[${txtIdx}] ('${text[txtIdx]}') with Pattern[${patIdx}] ('${pattern[patIdx]}')`,
        `比较 文本[${txtIdx}] ('${text[txtIdx]}') 与 模式串[${patIdx}] ('${pattern[patIdx]}')`
      ),
      state: { lps, pattern, text, txtIdx, patIdx, phase: 'SEARCH', foundIndices: [...foundIndices] },
      compareIndices: [txtIdx],
      highlightIndices: [patIdx]
    });

    if (pattern[patIdx] === text[txtIdx]) {
      patIdx++;
      txtIdx++;
      
      if (patIdx === m) {
        const startIdx = txtIdx - patIdx;
        foundIndices.push(startIdx);
        steps.push({
          description: desc(`Pattern found at index ${startIdx}!`, `在索引 ${startIdx} 处找到匹配！`),
          state: { lps, pattern, text, txtIdx, patIdx, phase: 'SEARCH', foundIndices: [...foundIndices] },
          foundIndices: [startIdx]
        });
        patIdx = lps[patIdx - 1];
      }
    } else {
      if (patIdx !== 0) {
        const oldPatIdx = patIdx;
        patIdx = lps[patIdx - 1];
        steps.push({
          description: desc(
            `Mismatch! Backtracking pattern index from ${oldPatIdx} to LPS[${oldPatIdx - 1}] = ${patIdx}`,
            `不匹配！将模式串索引从 ${oldPatIdx} 回溯到 LPS[${oldPatIdx - 1}] = ${patIdx}`
          ),
          state: { lps, pattern, text, txtIdx, patIdx, phase: 'SEARCH', foundIndices: [...foundIndices] }
        });
      } else {
        txtIdx++;
        steps.push({
          description: desc(`Mismatch at pattern start. Moving to next text character.`, `模式串开头不匹配。移动到文本的下一个字符。`),
          state: { lps, pattern, text, txtIdx, patIdx, phase: 'SEARCH', foundIndices: [...foundIndices] }
        });
      }
    }
  }

  steps.push({
    description: desc('Search completed.', '搜索完成。'),
    state: { lps, pattern, text, txtIdx, patIdx, phase: 'SEARCH', foundIndices: [...foundIndices] }
  });

  return steps;
}
