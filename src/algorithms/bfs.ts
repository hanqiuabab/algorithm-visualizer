import { Step } from '../types';

export function getBFSSteps(gridSize: number, start: [number, number], target: [number, number], lang: 'en' | 'zh' = 'zh'): Step[] {
  const steps: Step[] = [];
  const queue: [number, number][] = [start];
  const visited = new Set<string>();
  const parent: Record<string, [number, number] | null> = {};
  
  const desc = (en: string, zh: string) => lang === 'zh' ? zh : en;

  const key = (r: number, c: number) => `${r},${c}`;
  visited.add(key(start[0], start[1]));
  parent[key(start[0], start[1])] = null;

  steps.push({
    description: desc(`Starting BFS from (${start[0]}, ${start[1]})`, `从 (${start[0]}, ${start[1]}) 开始 BFS 遍历`),
    state: { queue: [...queue], visited: Array.from(visited), current: null, grid: [] }
  });

  const directions = [[0, 1], [1, 0], [0, -1], [-1, 0]];

  while (queue.length > 0) {
    const [r, c] = queue.shift()!;
    
    steps.push({
      description: desc(`Visiting cell (${r}, ${c})`, `访问单元格 (${r}, ${c})`),
      state: { queue: [...queue], visited: Array.from(visited), current: [r, c] },
      compareIndices: [r * gridSize + c]
    });

    if (r === target[0] && c === target[1]) {
      // Reconstruct path
      const path: [number, number][] = [];
      let curr: [number, number] | null = [r, c];
      while (curr) {
        path.unshift(curr);
        curr = parent[key(curr[0], curr[1])];
      }
      
      steps.push({
        description: desc(`Target reached at (${r}, ${c})! Reconstructing path.`, `在 (${r}, ${c}) 找到目标点！正在重建路径。`),
        state: { queue: [...queue], visited: Array.from(visited), current: [r, c], path },
        foundIndices: path.map(([pr, pc]) => pr * gridSize + pc)
      });
      return steps;
    }

    for (const [dr, dc] of directions) {
      const nr = r + dr;
      const nc = c + dc;
      const nKey = key(nr, nc);

      if (nr >= 0 && nr < gridSize && nc >= 0 && nc < gridSize && !visited.has(nKey)) {
        visited.add(nKey);
        queue.push([nr, nc]);
        parent[nKey] = [r, c];
        
        steps.push({
          description: desc(`Adding neighbor (${nr}, ${nc}) to the queue.`, `将邻居 (${nr}, ${nc}) 加入队列。`),
          state: { queue: [...queue], visited: Array.from(visited), current: [r, c], neighbor: [nr, nc] },
          highlightIndices: [nr * gridSize + nc]
        });
      }
    }
  }

  steps.push({
    description: desc('Target not reachable.', '目标不可达。'),
    state: { queue: [], visited: Array.from(visited), current: null }
  });

  return steps;
}
