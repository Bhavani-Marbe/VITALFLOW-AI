import React from 'react';
import { Medication } from '../../types/index.js';
import { Pill, Check, Clock } from 'lucide-react';

interface MedicinesCardProps {
  medications?: Medication[];
  onToggleComplete?: (id: string) => void;
}

export const MedicinesCard: React.FC<MedicinesCardProps> = ({ medications = [], onToggleComplete }) => {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center">
            <Pill className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Daily Medication Schedule</h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Prescribed treatment adherence</p>
          </div>
        </div>
      </div>

      <div className="space-y-2.5">
        {medications.map((med) => (
          <div
            key={med.id}
            className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-700/60 flex items-center justify-between gap-3"
          >
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-teal-100 dark:bg-teal-900/50 flex items-center justify-center text-teal-600 dark:text-teal-300 font-bold shrink-0">
                <Pill className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  {med.name} <span className="text-[11px] font-normal text-slate-500">({med.dosage})</span>
                </h4>
                <div className="flex items-center space-x-2 text-[11px] text-slate-500 dark:text-slate-400">
                  <span className="flex items-center space-x-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    <span>{med.timing}</span>
                  </span>
                  <span>•</span>
                  <span>{med.frequency}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => onToggleComplete && onToggleComplete(med.id)}
              className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-200 transition-colors shrink-0"
              title="Mark dose as taken"
            >
              <Check className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
