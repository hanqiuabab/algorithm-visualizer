import { Step } from '../types';

export function getQuickSortSteps(arr: number[], lang: 'en' | 'zh' = 'zh'): Step[] {
  const steps: Step[] = [];
  const data = [...arr];

  const desc = (en: string, zh: string) => lang === 'zh' ? zh : en;

  function partition(low: number, high: number): number {
    const pivot = data[high];
    steps.push({
      description: desc(`Choosing pivot: ${pivot} at index ${high}`, `选择基准值：${pivot}，位于索引 ${high}`),
      state: { data: [...data], low, high, pivotIdx: high },
      highlightIndices: [high]
    });

    let i = low - 1;
    for (let j = low; j < high; j++) {
      steps.push({
        description: desc(`Comparing ${data[j]} with pivot ${pivot}`, `比较 ${data[j]} 与基准值 ${pivot}`),
        state: { data: [...data], low, high, pivotIdx: high, i, j },
        compareIndices: [j, high]
      });

      if (data[j] < pivot) {
        i++;
        [data[i], data[j]] = [data[j], data[i]];
        steps.push({
          description: desc(`Swapping ${data[i]} and ${data[j]} because ${data[j]} < ${pivot}`, `交换 ${data[i]} 和 ${data[j]}，因为 ${data[j]} < ${pivot}`),
          state: { data: [...data], low, high, pivotIdx: high, i, j },
          highlightIndices: [i, j]
        });
      }
    }
    [data[i + 1], data[high]] = [data[high], data[i + 1]];
    steps.push({
      description: desc(`Placing pivot at its correct position: index ${i + 1}`, `将基准值放置在正确位置：索引 ${i + 1}`),
      state: { data: [...data], low, high, pivotIdx: i + 1 },
      highlightIndices: [i + 1, high]
    });
    return i + 1;
  }

  function quickSort(low: number, high: number) {
    if (low < high) {
      const pi = partition(low, high);
      quickSort(low, pi - 1);
      quickSort(pi + 1, high);
    }
  }

  steps.push({
    description: desc('Starting Quick Sort.', '开始快速排序。'),
    state: { data: [...data] }
  });

  quickSort(0, data.length - 1);

  steps.push({
    description: desc('Array is fully sorted.', '数组已完全排序。'),
    state: { data: [...data] },
    foundIndices: Array.from({ length: data.length }, (_, k) => k)
  });

  return steps;
}
