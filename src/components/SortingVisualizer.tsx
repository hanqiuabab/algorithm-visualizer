import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { getQuickSortSteps } from '../algorithms/sorting';
import { Controls } from './Controls';
import { cn } from '../utils/cn';
import { useApp } from '../context/AppContext';

export const SortingVisualizer: React.FC = () => {
  const { t, lang } = useApp();
  const [input, setInput] = useState('45, 12, 89, 34, 67, 23, 56, 10');
  const [data, setData] = useState([45, 12, 89, 34, 67, 23, 56, 10]);
  const [steps, setSteps] = useState(getQuickSortSteps([45, 12, 89, 34, 67, 23, 56, 10], lang));
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(500);

  useEffect(() => {
    const arr = input.split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n));
    if (arr.length > 0) {
      setData(arr);
      setSteps(getQuickSortSteps(arr, lang));
      setCurrentStepIdx(0);
      setIsPlaying(false);
    }
  }, [input, lang]);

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
  const { data: currentData } = currentStep.state;
  const compareIndices = currentStep.compareIndices || [];
  const highlightIndices = currentStep.highlightIndices || [];
  const foundIndices = currentStep.foundIndices || [];

  const maxVal = Math.max(...data);

  return (
    <div className="flex flex-col h-full bg-zinc-50 dark:bg-zinc-950">
      <div className="flex-1 p-8 overflow-auto">
        <div className="max-w-5xl mx-auto space-y-12">
          {/* Input */}
          <div className="space-y-2">
            <label className="text-xs font-mono text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">{t('input.array')}</label>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full p-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg font-mono focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:text-zinc-100"
            />
          </div>

          {/* Visualization Area */}
          <div className="h-64 flex items-end justify-center gap-2 px-4">
            {currentData.map((val: number, idx: number) => {
              const isComparing = compareIndices.includes(idx);
              const isSwapping = highlightIndices.includes(idx);
              const isSorted = foundIndices.includes(idx);

              return (
                <div key={idx} className="flex flex-col items-center flex-1 max-w-[60px] gap-2">
                  <div className="text-xs font-mono text-zinc-400 dark:text-zinc-500">{val}</div>
                  <motion.div
                    layout
                    className={cn(
                      "w-full rounded-t-lg transition-colors duration-300",
                      isSorted ? "bg-emerald-500" :
                      isSwapping ? "bg-amber-500" :
                      isComparing ? "bg-zinc-900 dark:bg-zinc-100" : "bg-zinc-300 dark:bg-zinc-800"
                    )}
                    style={{ height: `${(val / maxVal) * 200}px` }}
                    initial={false}
                  />
                  <div className="text-[10px] font-mono text-zinc-300 dark:text-zinc-700">{idx}</div>
                </div>
              );
            })}
          </div>

          {/* Description */}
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
