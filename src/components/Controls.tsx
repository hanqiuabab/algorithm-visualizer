import React from 'react';
import { Play, Pause, SkipBack, SkipForward, RotateCcw } from 'lucide-react';
import { cn } from '../utils/cn';
import { useApp } from '../context/AppContext';

interface ControlsProps {
  onNext: () => void;
  onPrev: () => void;
  onReset: () => void;
  onTogglePlay: () => void;
  isPlaying: boolean;
  currentStep: number;
  totalSteps: number;
  speed: number;
  setSpeed: (speed: number) => void;
}

export const Controls: React.FC<ControlsProps> = ({
  onNext,
  onPrev,
  onReset,
  onTogglePlay,
  isPlaying,
  currentStep,
  totalSteps,
  speed,
  setSpeed,
}) => {
  const { t } = useApp();

  return (
    <div className="flex flex-col gap-4 p-6 bg-white dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={onReset}
            className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-lg transition-colors"
            title="Reset"
          >
            <RotateCcw size={20} className="text-zinc-600 dark:text-zinc-400" />
          </button>
          <button
            onClick={onPrev}
            disabled={currentStep === 0}
            className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-lg transition-colors disabled:opacity-30"
            title="Previous Step"
          >
            <SkipBack size={20} className="text-zinc-600 dark:text-zinc-400" />
          </button>
          <button
            onClick={onTogglePlay}
            className="p-3 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-full hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors shadow-lg"
            title={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
          </button>
          <button
            onClick={onNext}
            disabled={currentStep === totalSteps - 1}
            className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-lg transition-colors disabled:opacity-30"
            title="Next Step"
          >
            <SkipForward size={20} className="text-zinc-600 dark:text-zinc-400" />
          </button>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end">
            <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">{t('controls.speed')}</span>
            <input
              type="range"
              min="100"
              max="2000"
              step="100"
              value={2100 - speed}
              onChange={(e) => setSpeed(2100 - parseInt(e.target.value))}
              className="w-32 h-1 bg-zinc-200 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-zinc-900 dark:accent-zinc-100"
            />
          </div>
          <div className="flex flex-col items-end min-w-[80px]">
            <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">{t('controls.step')}</span>
            <span className="text-sm font-mono font-medium dark:text-zinc-100">
              {currentStep + 1} / {totalSteps}
            </span>
          </div>
        </div>
      </div>
      
      <div className="w-full bg-zinc-100 dark:bg-zinc-900 h-1 rounded-full overflow-hidden">
        <div 
          className="bg-zinc-900 dark:bg-zinc-100 h-full transition-all duration-300"
          style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
        />
      </div>
    </div>
  );
};
