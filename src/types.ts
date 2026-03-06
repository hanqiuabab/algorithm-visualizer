export type AlgorithmType = 'KMP' | 'SORTING' | 'BFS' | 'BINARY_SEARCH' | 'DIJKSTRA';

export interface Step {
  description: string;
  state: any;
  highlightIndices?: number[];
  compareIndices?: number[];
  foundIndices?: number[];
}

export interface AlgorithmResult {
  steps: Step[];
}
