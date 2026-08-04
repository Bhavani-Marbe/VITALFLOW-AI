import React from 'react';
import { Activity, ShieldCheck, Heart, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-12 py-8 border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm text-slate-500 dark:text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-xs">
            <Activity className="w-3.5 h-3.5" />
          </div>
          <span className="font-bold text-slate-800 dark:text-slate-200">VitalFlow AI</span>
          <span>— Enterprise Patient Monitoring Platform</span>
        </div>

        <div className="flex items-center space-x-6">
          <span className="flex items-center space-x-1 text-slate-500">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>HIPAA Compliant Architecture</span>
          </span>
          <span className="flex items-center space-x-1 text-slate-500">
            <Sparkles className="w-4 h-4 text-blue-500" />
            <span>Google Gemini Powered</span>
          </span>
        </div>

        <div className="text-slate-400 dark:text-slate-500 text-[11px]">
          © 2026 VitalFlow AI. All rights reserved.
        </div>

      </div>
    </footer>
  );
};
