import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { getBinarySearchSteps } from '../algorithms/searching';
import { Controls } from './Controls';
import { cn } from '../utils/cn';
import { useApp } from '../context/AppContext';

export const BinarySearchVisualizer: React.FC = () => {
  const { t, lang } = useApp();
  const [input, setInput] = useState('10, 23, 34, 45, 56, 67, 89');
  const [target, setTarget] = useState(45);
  const [steps, setSteps] = useState(getBinarySearchSteps([10, 23, 34, 45, 56, 67, 89], 45, lang));
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(800);

  useEffect(() => {
    const arr = input.split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n));
    if (arr.length > 0) {
      setSteps(getBinarySearchSteps(arr, target, lang));
      setCurrentStepIdx(0);
      setIsPlaying(false);
    }
  }, [input, target, lang]);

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
  const { data, low, high, mid } = currentStep.state;
  const compareIndices = currentStep.compareIndices || [];
  const foundIndices = currentStep.foundIndices || [];

  return (
    <div className="flex flex-col h-full bg-zinc-50 dark:bg-zinc-950">
      <div className="flex-1 p-8 overflow-auto">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-mono text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">{t('input.array')}</label>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="w-full p-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg font-mono focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:text-zinc-100"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-mono text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">{t('input.target')}</label>
              <input
                type="number"
                value={target}
                onChange={(e) => setTarget(parseInt(e.target.value))}
                className="w-full p-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg font-mono focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:text-zinc-100"
              />
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {data.map((val: number, idx: number) => {
              const isMid = mid === idx;
              const isFound = foundIndices.includes(idx);
              const isExcluded = idx < low || idx > high;

              return (
                <motion.div
                  key={idx}
                  layout
                  className={cn(
                    "w-14 h-14 flex items-center justify-center border rounded-lg font-mono text-lg transition-all duration-300",
                    isFound ? "bg-emerald-500 text-white border-emerald-600" :
                    isMid ? "bg-zinc-900 text-white border-zinc-900 dark:bg-zinc-100 dark:text-zinc-900" :
                    isExcluded ? "bg-zinc-100 text-zinc-300 border-zinc-200 dark:bg-zinc-900 dark:text-zinc-700 dark:border-zinc-800" :
                    "bg-white border-zinc-200 dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-100"
                  )}
                >
                  {val}
                </motion.div>
              );
            })}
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
