import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { KMPVisualizer } from './components/KMPVisualizer';
import { SortingVisualizer } from './components/SortingVisualizer';
import { BFSVisualizer } from './components/BFSVisualizer';
import { BinarySearchVisualizer } from './components/BinarySearchVisualizer';
import { DijkstraVisualizer } from './components/DijkstraVisualizer';
import { AlgorithmType } from './types';
import { AppProvider } from './context/AppContext';

export default function App() {
  const [activeAlgo, setActiveAlgo] = useState<AlgorithmType>('KMP');

  return (
    <AppProvider>
      <div className="flex h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 antialiased overflow-hidden">
        <Sidebar activeAlgo={activeAlgo} setActiveAlgo={setActiveAlgo} />
        
        <main className="flex-1 relative overflow-hidden">
          {activeAlgo === 'KMP' && <KMPVisualizer />}
          {activeAlgo === 'SORTING' && <SortingVisualizer />}
          {activeAlgo === 'BFS' && <BFSVisualizer />}
          {activeAlgo === 'BINARY_SEARCH' && <BinarySearchVisualizer />}
          {activeAlgo === 'DIJKSTRA' && <DijkstraVisualizer />}
        </main>
      </div>
    </AppProvider>
  );
}
