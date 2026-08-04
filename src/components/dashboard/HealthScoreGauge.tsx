import React from 'react';
import { HealthScoreBreakdown } from '../../types/index.js';
import { ShieldCheck, TrendingUp, AlertTriangle, Sparkles } from 'lucide-react';

interface HealthScoreProps {
  scoreBreakdown?: HealthScoreBreakdown;
}

export const HealthScoreGauge: React.FC<HealthScoreProps> = ({
  scoreBreakdown = {
    score: 88,
    cardiovascular: 92,
    metabolic: 85,
    sleepQuality: 78,
    activityLevel: 88,
    status: 'Optimal',
    summary: 'Your overall vitality score is in the optimal range. Blood pressure and fasting glucose trends are well managed.',
  },
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Optimal':
        return 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800';
      case 'Good':
        return 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border-blue-200 dark:border-blue-800';
      default:
        return 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-800';
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">VitalFlow Health Index</h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">AI-computed multi-organ score</p>
          </div>
        </div>
        <span className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${getStatusColor(scoreBreakdown.status)}`}>
          {scoreBreakdown.status} Health
        </span>
      </div>

      {/* Main Score Display */}
      <div className="flex flex-col sm:flex-row items-center gap-6 p-4 rounded-xl bg-gradient-to-r from-blue-50/60 via-slate-50 to-emerald-50/60 dark:from-slate-900/60 dark:via-slate-800 dark:to-emerald-950/30 border border-slate-100 dark:border-slate-700/60">
        <div className="relative w-28 h-28 flex items-center justify-center shrink-0">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
            <path
              className="text-slate-200 dark:text-slate-700"
              strokeWidth="3.5"
              stroke="currentColor"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <path
              className="text-emerald-500 transition-all duration-1000 ease-out"
              strokeDasharray={`${scoreBreakdown.score}, 100`}
              strokeWidth="3.5"
              strokeLinecap="round"
              stroke="currentColor"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
          </svg>
          <div className="absolute text-center">
            <span className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">{scoreBreakdown.score}</span>
            <span className="text-[10px] block font-semibold text-slate-400 uppercase">/ 100</span>
          </div>
        </div>

        <div className="space-y-2 flex-1 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start space-x-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <Sparkles className="w-4 h-4" />
            <span>AI Health Assessment</span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{scoreBreakdown.summary}</p>
        </div>
      </div>

      {/* Sub-Metrics Progress Bars */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <div className="flex justify-between text-xs font-semibold mb-1 text-slate-700 dark:text-slate-300">
            <span>Cardiovascular</span>
            <span className="text-emerald-600 dark:text-emerald-400">{scoreBreakdown.cardiovascular}%</span>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
            <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${scoreBreakdown.cardiovascular}%` }} />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs font-semibold mb-1 text-slate-700 dark:text-slate-300">
            <span>Metabolic Health</span>
            <span className="text-blue-600 dark:text-blue-400">{scoreBreakdown.metabolic}%</span>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
            <div className="bg-blue-500 h-full rounded-full" style={{ width: `${scoreBreakdown.metabolic}%` }} />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs font-semibold mb-1 text-slate-700 dark:text-slate-300">
            <span>Sleep Quality</span>
            <span className="text-indigo-600 dark:text-indigo-400">{scoreBreakdown.sleepQuality}%</span>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
            <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${scoreBreakdown.sleepQuality}%` }} />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs font-semibold mb-1 text-slate-700 dark:text-slate-300">
            <span>Physical Activity</span>
            <span className="text-teal-600 dark:text-teal-400">{scoreBreakdown.activityLevel}%</span>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
            <div className="bg-teal-500 h-full rounded-full" style={{ width: `${scoreBreakdown.activityLevel}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
};
