import React, { useState, useEffect } from 'react';
import { api } from '../services/api.js';
import { VitalReading } from '../types/index.js';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  AreaChart,
  Area
} from 'recharts';
import {
  Activity,
  Heart,
  Wind,
  Droplets,
  Moon,
  PlusCircle,
  TrendingUp,
  Scale,
  Thermometer,
  Trash2,
  Search,
  Calendar
} from 'lucide-react';

interface VitalsTrackingPageProps {
  onOpenAddModal: () => void;
}

export const VitalsTrackingPage: React.FC<VitalsTrackingPageProps> = ({ onOpenAddModal }) => {
  const [vitals, setVitals] = useState<VitalReading[]>([]);
  const [timeframe, setTimeframe] = useState<'7d' | '30d'>('7d');
  const [waterIntake, setWaterIntake] = useState(2400); // ml
  const [searchQuery, setSearchQuery] = useState('');

  const loadVitals = async () => {
    try {
      const data = await api.getVitals();
      setVitals(data);
    } catch (err) {
      console.error('Failed to load vitals:', err);
    }
  };

  useEffect(() => {
    loadVitals();
  }, []);

  const handleDeleteVital = async (id: string) => {
    try {
      await api.deleteVitalReading(id);
      loadVitals();
    } catch (err) {
      console.error('Failed to delete vital reading:', err);
    }
  };

  const chartData = [...vitals]
    .reverse()
    .slice(0, timeframe === '7d' ? 7 : 30)
    .map((v) => ({
      date: new Date(v.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' }),
      systolic: v.systolicBp,
      diastolic: v.diastolicBp,
      heartRate: v.heartRate,
      spO2: v.oxygenSaturation,
      sleep: v.sleepHours,
      water: v.waterIntakeMl,
    }));

  const handleLogWater = (amount: number) => {
    setWaterIntake((prev) => Math.min(prev + amount, 4000));
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
            <Activity className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900 dark:text-slate-100">Continuous Vitals Analytics</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Interactive biometric trend graphs for cardiovascular and metabolic parameters.
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="bg-slate-100 dark:bg-slate-700 p-1 rounded-xl flex text-xs font-semibold">
            <button
              onClick={() => setTimeframe('7d')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${timeframe === '7d' ? 'bg-white dark:bg-slate-800 text-blue-600 shadow-xs' : 'text-slate-500'}`}
            >
              7 Days
            </button>
            <button
              onClick={() => setTimeframe('30d')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${timeframe === '30d' ? 'bg-white dark:bg-slate-800 text-blue-600 shadow-xs' : 'text-slate-500'}`}
            >
              30 Days
            </button>
          </div>

          <button
            onClick={onOpenAddModal}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors shadow-sm"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Log Reading</span>
          </button>
        </div>
      </div>

      {/* Chart 1: Blood Pressure Trends (Systolic & Diastolic) */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center space-x-2">
              <Activity className="w-4 h-4 text-rose-500" />
              <span>Blood Pressure Trends (mmHg)</span>
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Systolic vs Diastolic daily readings</p>
          </div>
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-lg">
            7-Day Mean: 122/81 mmHg
          </span>
        </div>

        <div className="h-72 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.5} />
              <XAxis dataKey="date" tick={{ fontSize: 11 }} />
              <YAxis domain={[60, 160]} tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Line type="monotone" dataKey="systolic" stroke="#ef4444" strokeWidth={3} dot={{ r: 4 }} name="Systolic (mmHg)" />
              <Line type="monotone" dataKey="diastolic" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} name="Diastolic (mmHg)" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Grid: Heart Rate & Sleep Duration */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Heart Rate Chart */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center space-x-2">
              <Heart className="w-4 h-4 text-rose-500 animate-pulse" />
              <span>Resting Heart Rate (bpm)</span>
            </h3>
            <span className="text-xs font-semibold text-slate-500">Target: 60-80 bpm</span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.5} />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis domain={[50, 100]} tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                <Area type="monotone" dataKey="heartRate" stroke="#ec4899" fill="#fbcfe8" fillOpacity={0.4} strokeWidth={2.5} name="Heart Rate" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sleep Quality & Duration */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center space-x-2">
              <Moon className="w-4 h-4 text-indigo-500" />
              <span>Sleep Duration (Hours)</span>
            </h3>
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">Target: 7.5 - 8.5 hrs</span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.5} />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis domain={[4, 10]} tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                <Area type="monotone" dataKey="sleep" stroke="#6366f1" fill="#c7d2fe" fillOpacity={0.4} strokeWidth={2.5} name="Sleep (hrs)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Interactive Water Intake & Hydration Tracker */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-600 flex items-center justify-center font-bold">
              <Droplets className="w-6 h-6 text-sky-500" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Daily Hydration Tracker</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Target: 2,500 ml daily</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => handleLogWater(250)}
              className="px-3 py-1.5 rounded-xl bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border border-sky-200/60 text-xs font-bold hover:bg-sky-100 transition-colors"
            >
              + 250ml Glass
            </button>
            <button
              onClick={() => handleLogWater(500)}
              className="px-3 py-1.5 rounded-xl bg-sky-600 text-white text-xs font-bold hover:bg-sky-700 transition-colors shadow-xs"
            >
              + 500ml Bottle
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
            <span>Hydration Progress</span>
            <span className="text-sky-600 dark:text-sky-400">{waterIntake} ml / 2,500 ml ({Math.min(100, Math.round((waterIntake / 2500) * 100))}%)</span>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-700 h-3 rounded-full overflow-hidden">
            <div
              className="bg-sky-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, (waterIntake / 2500) * 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Vitals History Table */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Vital Logs History</h3>
            <p className="text-[11px] text-slate-500">Historical biometric readings table</p>
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search date or vitals..."
              className="pl-8 pr-3 py-1.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700 dark:text-slate-300">
            <thead className="bg-slate-50 dark:bg-slate-900/60 text-slate-500 font-bold uppercase text-[10px]">
              <tr>
                <th className="p-3">Date & Time</th>
                <th className="p-3">Blood Pressure</th>
                <th className="p-3">Heart Rate</th>
                <th className="p-3">SpO2</th>
                <th className="p-3">Temp</th>
                <th className="p-3">Weight</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
              {vitals
                .filter((v) => {
                  const dStr = new Date(v.timestamp).toLocaleDateString();
                  return (
                    dStr.includes(searchQuery) ||
                    v.systolicBp.toString().includes(searchQuery) ||
                    v.diastolicBp.toString().includes(searchQuery)
                  );
                })
                .map((v) => (
                  <tr key={v.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/30">
                    <td className="p-3 font-medium">
                      {new Date(v.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td className="p-3 font-bold text-slate-900 dark:text-slate-100">
                      {v.systolicBp}/{v.diastolicBp} mmHg
                    </td>
                    <td className="p-3">{v.heartRate} bpm</td>
                    <td className="p-3">{v.oxygenSaturation}%</td>
                    <td className="p-3">{v.temperature}°C</td>
                    <td className="p-3">{v.weightKg} kg</td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => handleDeleteVital(v.id)}
                        className="p-1.5 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 rounded-lg transition-colors"
                        title="Delete reading"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
