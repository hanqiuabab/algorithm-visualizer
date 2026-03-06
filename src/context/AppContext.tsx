import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'zh';
type Theme = 'light' | 'dark';

interface AppContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  theme: Theme;
  toggleTheme: () => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    'app.name': 'AlgoVisualizer',
    'app.tagline': 'Interactive Learning',
    'sidebar.info': 'Select an algorithm to start visualization',
    'algo.kmp': 'KMP Search',
    'algo.kmp.desc': 'String matching algorithm',
    'algo.sorting': 'Quick Sort',
    'algo.sorting.desc': 'Advanced sorting algorithm',
    'algo.bfs': 'BFS Traversal',
    'algo.bfs.desc': 'Graph traversal algorithm',
    'algo.binarySearch': 'Binary Search',
    'algo.binarySearch.desc': 'Efficient search in sorted array',
    'algo.dijkstra': 'Dijkstra',
    'algo.dijkstra.desc': 'Shortest path in graph',
    'controls.speed': 'Speed',
    'controls.step': 'Step',
    'input.text': 'Text',
    'input.pattern': 'Pattern',
    'input.array': 'Input Array (comma separated)',
    'input.target': 'Target Value',
    'bfs.instructions': 'Click on the grid to change the target location. The start is fixed at (0,0).',
    'bfs.label': 'Instructions',
    'search.viz': 'Search Visualization',
    'lps.viz': 'LPS Array (Longest Proper Prefix which is also Suffix)',
  },
  zh: {
    'app.name': '算法可视化',
    'app.tagline': '交互式学习',
    'sidebar.info': '选择一个算法开始可视化',
    'algo.kmp': 'KMP 搜索',
    'algo.kmp.desc': '字符串匹配算法',
    'algo.sorting': '快速排序',
    'algo.sorting.desc': '高效排序算法',
    'algo.bfs': 'BFS 遍历',
    'algo.bfs.desc': '图遍历算法',
    'algo.binarySearch': '二分查找',
    'algo.binarySearch.desc': '有序数组中的高效查找',
    'algo.dijkstra': 'Dijkstra 算法',
    'algo.dijkstra.desc': '图中的最短路径算法',
    'controls.speed': '速度',
    'controls.step': '步骤',
    'input.text': '文本',
    'input.pattern': '模式串',
    'input.array': '输入数组 (逗号分隔)',
    'input.target': '目标值',
    'bfs.instructions': '点击网格更改目标位置。起点固定在 (0,0)。',
    'bfs.label': '说明',
    'search.viz': '搜索可视化',
    'lps.viz': 'LPS 数组 (最长相等前后缀)',
  }
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>('zh');
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const t = (key: string) => translations[lang][key] || key;

  return (
    <AppContext.Provider value={{ lang, setLang, theme, toggleTheme, t }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
