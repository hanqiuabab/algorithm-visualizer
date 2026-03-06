import { Step } from '../types';

export function getBinarySearchSteps(arr: number[], target: number, lang: 'en' | 'zh' = 'zh'): Step[] {
  const steps: Step[] = [];
  const data = [...arr].sort((a, b) => a - b);
  let low = 0;
  let high = data.length - 1;

  const desc = (en: string, zh: string) => lang === 'zh' ? zh : en;

  steps.push({
    description: desc(`Starting Binary Search for ${target} in sorted array.`, `开始在有序数组中二分查找 ${target}。`),
    state: { data: [...data], low, high, mid: -1 }
  });

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    steps.push({
      description: desc(`Checking middle element at index ${mid} (value: ${data[mid]})`, `检查索引 ${mid} 处的中间元素 (值: ${data[mid]})`),
      state: { data: [...data], low, high, mid },
      compareIndices: [mid]
    });

    if (data[mid] === target) {
      steps.push({
        description: desc(`Target ${target} found at index ${mid}!`, `在索引 ${mid} 处找到目标值 ${target}！`),
        state: { data: [...data], low, high, mid },
        foundIndices: [mid]
      });
      return steps;
    }

    if (data[mid] < target) {
      low = mid + 1;
      steps.push({
        description: desc(`${data[mid]} < ${target}. Searching in the right half (indices ${low} to ${high}).`, `${data[mid]} < ${target}。在右半部分查找 (索引 ${low} 到 ${high})。`),
        state: { data: [...data], low, high, mid }
      });
    } else {
      high = mid - 1;
      steps.push({
        description: desc(`${data[mid]} > ${target}. Searching in the left half (indices ${low} to ${high}).`, `${data[mid]} > ${target}。在左半部分查找 (索引 ${low} 到 ${high})。`),
        state: { data: [...data], low, high, mid }
      });
    }
  }

  steps.push({
    description: desc(`Target ${target} not found in the array.`, `数组中未找到目标值 ${target}。`),
    state: { data: [...data], low, high, mid: -1 }
  });

  return steps;
}
