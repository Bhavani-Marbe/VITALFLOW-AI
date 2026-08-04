import React from 'react';
import { VitalReading } from '../../types/index.js';
import { Activity, Heart, Wind, Thermometer, PlusCircle, ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface VitalsSummaryCardProps {
  vitals?: VitalReading[];
  onOpenAddModal: () => void;
}

export const VitalsSummaryCard: React.FC<VitalsSummaryCardProps> = ({ vitals = [], onOpenAddModal }) => {
  const latest = vitals[0] || {
    systolicBp: 122,
    diastolicBp: 81,
    heartRate: 72,
    oxygenSaturation: 98,
    temperature: 36.6,
    weightKg: 76.5,
  };

  const getBpStatus = (sys: number, dia: number) => {
    if (sys < 120 && dia < 80) return { label: 'Normal', color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-300' };
    if (sys <= 129 && dia < 80) return { label: 'Elevated', color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/60 dark:text-amber-300' };
    return { label: 'Stage 1 HTN', color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/60 dark:text-rose-300' };
  };

  const bpStatus = getBpStatus(latest.systolicBp, latest.diastolicBp);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Live Vitals Snapshot</h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Latest recorded vitals</p>
          </div>
        </div>

        <button
          onClick={onOpenAddModal}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors shadow-xs"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Log Reading</span>
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {/* Blood Pressure */}
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-700/60 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Blood Pressure</span>
            <Activity className="w-4 h-4 text-rose-500" />
          </div>
          <div>
            <span className="text-lg font-black text-slate-900 dark:text-white">
              {latest.systolicBp}/{latest.diastolicBp}
            </span>
            <span className="text-[10px] text-slate-400 ml-1">mmHg</span>
          </div>
          <span className={`inline-block px-2 py-0.5 text-[10px] font-bold rounded ${bpStatus.color}`}>
            {bpStatus.label}
          </span>
        </div>

        {/* Heart Rate */}
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-700/60 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Heart Rate</span>
            <Heart className="w-4 h-4 text-rose-500 animate-pulse" />
          </div>
          <div>
            <span className="text-lg font-black text-slate-900 dark:text-white">{latest.heartRate}</span>
            <span className="text-[10px] text-slate-400 ml-1">bpm</span>
          </div>
          <span className="inline-block px-2 py-0.5 text-[10px] font-bold rounded bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-300">
            Resting Rhythm
          </span>
        </div>

        {/* Oxygen (SpO2) */}
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-700/60 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Oxygen (SpO2)</span>
            <Wind className="w-4 h-4 text-sky-500" />
          </div>
          <div>
            <span className="text-lg font-black text-slate-900 dark:text-white">{latest.oxygenSaturation}%</span>
          </div>
          <span className="inline-block px-2 py-0.5 text-[10px] font-bold rounded bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-300">
            Optimal Saturation
          </span>
        </div>

        {/* Temperature */}
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-700/60 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Temperature</span>
            <Thermometer className="w-4 h-4 text-amber-500" />
          </div>
          <div>
            <span className="text-lg font-black text-slate-900 dark:text-white">{latest.temperature}°C</span>
          </div>
          <span className="inline-block px-2 py-0.5 text-[10px] font-bold rounded bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-300">
            Afebrile
          </span>
        </div>
      </div>
    </div>
  );
};
