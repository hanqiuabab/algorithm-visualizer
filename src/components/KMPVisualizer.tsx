import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { getKMPSteps } from '../algorithms/kmp';
import { Controls } from './Controls';
import { cn } from '../utils/cn';
import { useApp } from '../context/AppContext';

export const KMPVisualizer: React.FC = () => {
  const { t, lang } = useApp();
  const [text, setText] = useState('ABABDABACDABABCABAB');
  const [pattern, setPattern] = useState('ABABCABAB');
  const [steps, setSteps] = useState(getKMPSteps('ABABDABACDABABCABAB', 'ABABCABAB', lang));
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(500);

  useEffect(() => {
    setSteps(getKMPSteps(text, pattern, lang));
    setCurrentStepIdx(0);
    setIsPlaying(false);
  }, [text, pattern, lang]);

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
  const { phase, lps, txtIdx, patIdx, foundIndices } = currentStep.state;

  return (
    <div className="flex flex-col h-full bg-zinc-50 dark:bg-zinc-950">
      <div className="flex-1 p-8 overflow-auto">
        <div className="max-w-5xl mx-auto space-y-12">
          {/* Inputs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-mono text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">{t('input.text')}</label>
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value.toUpperCase())}
                className="w-full p-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg font-mono focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:text-zinc-100"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-mono text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">{t('input.pattern')}</label>
              <input
                type="text"
                value={pattern}
                onChange={(e) => setPattern(e.target.value.toUpperCase())}
                className="w-full p-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg font-mono focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:text-zinc-100"
              />
            </div>
          </div>

          {/* Visualization Area */}
          <div className="space-y-8">
            {/* Text Visualization */}
            <div className="space-y-4">
              <h3 className="text-sm font-mono text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">{t('search.viz')}</h3>
              <div className="relative">
                {/* Text Row */}
                <div className="flex gap-1 overflow-x-auto pb-4">
                  {text.split('').map((char, idx) => {
                    const isComparing = phase === 'SEARCH' && idx === txtIdx;
                    const isFound = foundIndices?.some((start: number) => idx >= start && idx < start + pattern.length);
                    
                    return (
                      <div
                        key={idx}
                        className={cn(
                          "w-10 h-12 flex items-center justify-center border rounded font-mono text-lg transition-all duration-300 shrink-0",
                          isComparing ? "bg-zinc-900 text-white border-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 scale-110 z-10" : "bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 dark:text-zinc-100",
                          isFound && !isComparing && "bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400"
                        )}
                      >
                        {char}
                      </div>
                    );
                  })}
                </div>

                {/* Pattern Row (Animated) */}
                {phase === 'SEARCH' && (
                  <motion.div 
                    className="flex gap-1 absolute top-16"
                    animate={{ x: (txtIdx - patIdx) * 44 }} // 40px width + 4px gap
                    transition={{ type: 'spring', damping: 20, stiffness: 100 }}
                  >
                    {pattern.split('').map((char, idx) => {
                      const isComparing = idx === patIdx;
                      return (
                        <div
                          key={idx}
                          className={cn(
                            "w-10 h-10 flex items-center justify-center border rounded font-mono text-sm transition-all duration-300 shrink-0",
                            isComparing ? "bg-zinc-900 text-white border-zinc-900 dark:bg-zinc-100 dark:text-zinc-900" : "bg-zinc-100 dark:bg-zinc-900 border-zinc-300 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400"
                          )}
                        >
                          {char}
                        </div>
                      );
                    })}
                  </motion.div>
                )}
              </div>
            </div>

            {/* LPS Array Visualization */}
            <div className="space-y-4 pt-12">
              <h3 className="text-sm font-mono text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">{t('lps.viz')}</h3>
              <div className="flex flex-col gap-2">
                <div className="flex gap-1">
                  {pattern.split('').map((char, idx) => (
                    <div key={idx} className="w-10 h-8 flex items-center justify-center font-mono text-xs text-zinc-400 dark:text-zinc-500">
                      {idx}
                    </div>
                  ))}
                </div>
                <div className="flex gap-1">
                  {pattern.split('').map((char, idx) => (
                    <div key={idx} className="w-10 h-10 flex items-center justify-center border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 font-mono dark:text-zinc-100">
                      {char}
                    </div>
                  ))}
                </div>
                <div className="flex gap-1">
                  {lps.map((val: number, idx: number) => {
                    const isHighlight = phase === 'LPS' && idx === currentStep.state.i;
                    return (
                      <motion.div
                        key={idx}
                        layout
                        className={cn(
                          "w-10 h-10 flex items-center justify-center border font-mono transition-all duration-300",
                          isHighlight ? "bg-zinc-900 text-white border-zinc-900 dark:bg-zinc-100 dark:text-zinc-900" : "bg-zinc-50 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400"
                        )}
                      >
                        {val}
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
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
