import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { getDijkstraSteps } from '../algorithms/dijkstra';
import { Controls } from './Controls';
import { cn } from '../utils/cn';
import { useApp } from '../context/AppContext';

export const DijkstraVisualizer: React.FC = () => {
  const { t, lang } = useApp();
  const gridSize = 10;
  const [start, setStart] = useState<[number, number]>([0, 0]);
  const [target, setTarget] = useState<[number, number]>([8, 8]);
  const [steps, setSteps] = useState(getDijkstraSteps(gridSize, [0, 0], [8, 8], lang));
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(100);

  useEffect(() => {
    setSteps(getDijkstraSteps(gridSize, start, target, lang));
    setCurrentStepIdx(0);
    setIsPlaying(false);
  }, [start, target, lang]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying && currentStepIdx < steps.length - 1) {
      timer = setTimeout(() => {
        setCurrentStepIdx((prev) => prev + 1);
      }, speed);
    } else if (currentStepIdx === steps.length - 1) {
      setIsPlaying(false);
    }
    return () => clearTimeout(timer);
  }, [isPlaying, currentStepIdx, steps.length, speed]);

  const currentStep = steps[currentStepIdx];
  const { visited, current, path, neighbor, distances } = currentStep.state;
  const foundIndices = currentStep.foundIndices || [];

  return (
    <div className="flex flex-col h-full bg-zinc-50 dark:bg-zinc-950">
      <div className="flex-1 p-8 overflow-auto">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl">
              <p className="text-xs font-mono text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mb-2">{t('bfs.label')}</p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">{t('bfs.instructions')}</p>
            </div>
          </div>

          <div className="flex justify-center">
            <div 
              className="grid gap-1 bg-zinc-200 dark:bg-zinc-800 p-1 rounded-lg shadow-inner"
              style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)` }}
            >
              {Array.from({ length: gridSize * gridSize }).map((_, idx) => {
                const r = Math.floor(idx / gridSize);
                const c = idx % gridSize;
                const isStart = r === start[0] && c === start[1];
                const isTarget = r === target[0] && c === target[1];
                const isVisited = visited.includes(`${r},${c}`);
                const isCurrent = current && current[0] === r && current[1] === c;
                const isNeighbor = neighbor && neighbor[0] === r && neighbor[1] === c;
                const isPath = path?.some(([pr, pc]: [number, number]) => pr === r && pc === c);
                const dist = distances[`${r},${c}`];

                return (
                  <motion.div
                    key={idx}
                    onClick={() => setTarget([r, c])}
                    className={cn(
                      "w-10 h-10 rounded-sm cursor-pointer transition-colors duration-200 flex flex-col items-center justify-center relative",
                      isStart ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" :
                      isTarget ? "bg-rose-500 text-white" :
                      isPath ? "bg-emerald-500" :
                      isCurrent ? "bg-zinc-800 dark:bg-zinc-200" :
                      isNeighbor ? "bg-amber-400" :
                      isVisited ? "bg-sky-200 dark:bg-sky-900/40" : "bg-white dark:bg-zinc-900"
                    )}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {isStart && <span className="text-[10px] font-bold">S</span>}
                    {isTarget && <span className="text-[10px] font-bold">T</span>}
                    {!isStart && !isTarget && dist !== Infinity && (
                      <span className="text-[8px] font-mono text-zinc-500 dark:text-zinc-400 absolute bottom-0.5 right-0.5">
                        {dist}
                      </span>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-sm">
            <p className="text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed">
              {currentStep.description}
            </p>
          </div>
        </div>
      </div>

      <Controls
        currentStep={currentStepIdx}
        totalSteps={steps.length}
        isPlaying={isPlaying}
        onNext={() => setCurrentStepIdx(prev => Math.min(prev + 1, steps.length - 1))}
        onPrev={() => setCurrentStepIdx(prev => Math.max(prev - 1, 0))}
        onReset={() => setCurrentStepIdx(0)}
        onTogglePlay={() => setIsPlaying(!isPlaying)}
        speed={speed}
        setSpeed={setSpeed}
      />
    </div>
  );
};
