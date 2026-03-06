import { Step } from '../types';

export function getDijkstraSteps(gridSize: number, start: [number, number], target: [number, number], lang: 'en' | 'zh' = 'zh'): Step[] {
  const steps: Step[] = [];
  const distances: Record<string, number> = {};
  const parent: Record<string, [number, number] | null> = {};
  const visited = new Set<string>();
  const pq: { pos: [number, number]; dist: number }[] = [];

  const desc = (en: string, zh: string) => lang === 'zh' ? zh : en;
  const key = (r: number, c: number) => `${r},${c}`;

  for (let r = 0; r < gridSize; r++) {
    for (let c = 0; c < gridSize; c++) {
      distances[key(r, c)] = Infinity;
    }
  }

  distances[key(start[0], start[1])] = 0;
  pq.push({ pos: start, dist: 0 });

  steps.push({
    description: desc(`Initializing Dijkstra from (${start[0]}, ${start[1]})`, `从 (${start[0]}, ${start[1]}) 开始初始化 Dijkstra 算法`),
    state: { distances: { ...distances }, visited: Array.from(visited), current: null }
  });

  const directions = [[0, 1], [1, 0], [0, -1], [-1, 0]];

  while (pq.length > 0) {
    pq.sort((a, b) => a.dist - b.dist);
    const { pos: [r, c], dist } = pq.shift()!;
    const currentKey = key(r, c);

    if (visited.has(currentKey)) continue;
    visited.add(currentKey);

    steps.push({
      description: desc(`Visiting node (${r}, ${c}) with distance ${dist}`, `访问节点 (${r}, ${c})，当前距离为 ${dist}`),
      state: { distances: { ...distances }, visited: Array.from(visited), current: [r, c] }
    });

    if (r === target[0] && c === target[1]) {
      const path: [number, number][] = [];
      let curr: [number, number] | null = [r, c];
      while (curr) {
        path.unshift(curr);
        curr = parent[key(curr[0], curr[1])];
      }
      steps.push({
        description: desc(`Target reached! Shortest path found.`, `找到目标点！已确定最短路径。`),
        state: { distances: { ...distances }, visited: Array.from(visited), current: [r, c], path },
        foundIndices: path.map(([pr, pc]) => pr * gridSize + pc)
      });
      return steps;
    }

    for (const [dr, dc] of directions) {
      const nr = r + dr;
      const nc = c + dc;
      const nKey = key(nr, nc);

      if (nr >= 0 && nr < gridSize && nc >= 0 && nc < gridSize && !visited.has(nKey)) {
        const newDist = dist + 1; // Assuming edge weight is 1 for grid
        if (newDist < distances[nKey]) {
          distances[nKey] = newDist;
          parent[nKey] = [r, c];
          pq.push({ pos: [nr, nc], dist: newDist });
          
          steps.push({
            description: desc(`Updating distance to (${nr}, ${nc}) to ${newDist}`, `更新到 (${nr}, ${nc}) 的距离为 ${newDist}`),
            state: { distances: { ...distances }, visited: Array.from(visited), current: [r, c], neighbor: [nr, nc] },
            highlightIndices: [nr * gridSize + nc]
          });
        }
      }
    }
  }

  return steps;
}
