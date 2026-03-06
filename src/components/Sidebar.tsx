import React from 'react';
import { Search, BarChart3, Network, Info, Globe, Moon, Sun, Binary } from 'lucide-react';
import { cn } from '../utils/cn';
import { AlgorithmType } from '../types';
import { useApp } from '../context/AppContext';

interface SidebarProps {
  activeAlgo: AlgorithmType;
  setActiveAlgo: (algo: AlgorithmType) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeAlgo, setActiveAlgo }) => {
  const { lang, setLang, theme, toggleTheme, t } = useApp();

  const items = [
    { id: 'KMP' as AlgorithmType, label: t('algo.kmp'), icon: Search, description: t('algo.kmp.desc') },
    { id: 'SORTING' as AlgorithmType, label: t('algo.sorting'), icon: BarChart3, description: t('algo.sorting.desc') },
    { id: 'BINARY_SEARCH' as AlgorithmType, label: t('algo.binarySearch'), icon: Binary, description: t('algo.binarySearch.desc') },
    { id: 'BFS' as AlgorithmType, label: t('algo.bfs'), icon: Network, description: t('algo.bfs.desc') },
    { id: 'DIJKSTRA' as AlgorithmType, label: t('algo.dijkstra'), icon: Network, description: t('algo.dijkstra.desc') },
  ];

  return (
    <div className="w-80 h-full bg-white dark:bg-zinc-950 border-r border-zinc-200 dark:border-zinc-800 flex flex-col">
      <div className="p-8 border-b border-zinc-100 dark:border-zinc-900">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">{t('app.name')}</h1>
          <div className="flex gap-2">
            <button 
              onClick={() => setLang(lang === 'en' ? 'zh' : 'en')}
              className="p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-lg transition-colors text-zinc-500"
              title="Switch Language"
            >
              <Globe size={18} />
            </button>
            <button 
              onClick={toggleTheme}
              className="p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-lg transition-colors text-zinc-500"
              title="Toggle Theme"
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>
          </div>
        </div>
        <p className="text-xs font-mono text-zinc-400 dark:text-zinc-500 mt-1 uppercase tracking-widest">{t('app.tagline')}</p>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveAlgo(item.id)}
            className={cn(
              "w-full flex items-start gap-4 p-4 rounded-xl transition-all duration-200 group text-left",
              activeAlgo === item.id 
                ? "bg-zinc-900 text-white shadow-lg shadow-zinc-200 dark:bg-zinc-100 dark:text-zinc-900 dark:shadow-none" 
                : "hover:bg-zinc-50 dark:hover:bg-zinc-900 text-zinc-600 dark:text-zinc-400"
            )}
          >
            <item.icon className={cn(
              "shrink-0 mt-1",
              activeAlgo === item.id ? "text-white dark:text-zinc-900" : "text-zinc-400 group-hover:text-zinc-600 dark:group-hover:text-zinc-300"
            )} size={20} />
            <div className="flex flex-col">
              <span className="font-semibold">{item.label}</span>
              <span className={cn(
                "text-xs mt-0.5",
                activeAlgo === item.id ? "text-zinc-400 dark:text-zinc-500" : "text-zinc-400 dark:text-zinc-500"
              )}>{item.description}</span>
            </div>
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-zinc-100 dark:border-zinc-900 bg-zinc-50/50 dark:bg-zinc-900/20">
        <div className="flex items-center gap-3 text-zinc-400 dark:text-zinc-500">
          <Info size={16} />
          <span className="text-xs font-medium">{t('sidebar.info')}</span>
        </div>
      </div>
    </div>
  );
};
