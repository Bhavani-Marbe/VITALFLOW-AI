import React from 'react';
import { AIInsight } from '../../types/index.js';
import { Sparkles, ArrowRight, ShieldAlert, CheckCircle2 } from 'lucide-react';

interface AIInsightsCardProps {
  insights?: AIInsight[];
  onOpenAssistant: () => void;
}

export const AIInsightsCard: React.FC<AIInsightsCardProps> = ({ insights = [], onOpenAssistant }) => {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Gemini AI Health Insights</h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Personalized biometric observations</p>
          </div>
        </div>

        <button
          onClick={onOpenAssistant}
          className="flex items-center space-x-1 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
        >
          <span>Ask AI Assistant</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="space-y-3">
        {insights.slice(0, 2).map((item) => (
          <div
            key={item.id}
            className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-700/60 space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>{item.title}</span>
              </span>
              <span className="text-[10px] font-semibold text-slate-400">{item.category}</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{item.description}</p>
            <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-[11px] text-blue-800 dark:text-blue-300 font-medium">
              <span className="font-bold">Recommendation:</span> {item.actionItem}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
