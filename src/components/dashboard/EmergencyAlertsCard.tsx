import React, { useState } from 'react';
import { Phone, ShieldAlert, AlertTriangle, Stethoscope } from 'lucide-react';

interface EmergencyAlertsCardProps {
  primaryDoctorName?: string;
  emergencyContactPhone?: string;
}

export const EmergencyAlertsCard: React.FC<EmergencyAlertsCardProps> = ({
  primaryDoctorName = 'Dr. Sarah Jenkins',
  emergencyContactPhone = '+1 (555) 321-7654',
}) => {
  const [triggered, setTriggered] = useState(false);

  const handleTriggerEmergency = () => {
    setTriggered(true);
    setTimeout(() => setTriggered(false), 5000);
  };

  return (
    <div className="bg-gradient-to-r from-rose-500/10 via-rose-50 to-amber-50 dark:from-rose-950/40 dark:via-slate-900 dark:to-slate-900 rounded-2xl p-5 border border-rose-200 dark:border-rose-900/50 shadow-xs space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-rose-500 text-white flex items-center justify-center font-bold">
            <ShieldAlert className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-rose-900 dark:text-rose-200">Emergency & Care Response</h3>
            <p className="text-[11px] text-rose-700/80 dark:text-rose-300">Instant triage & emergency contact trigger</p>
          </div>
        </div>

        <button
          onClick={handleTriggerEmergency}
          className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-all shadow-md shadow-rose-500/20 active:scale-95 flex items-center space-x-1.5"
        >
          <Phone className="w-4 h-4" />
          <span>{triggered ? 'Alert Sent to Care Team!' : 'Emergency SOS'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
        <div className="p-2.5 rounded-xl bg-white/80 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Stethoscope className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <div>
              <p className="font-semibold text-slate-800 dark:text-slate-200">Primary Cardiologist</p>
              <p className="text-[11px] text-slate-500">{primaryDoctorName}</p>
            </div>
          </div>
          <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded">
            On Duty
          </span>
        </div>

        <div className="p-2.5 rounded-xl bg-white/80 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Phone className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <div>
              <p className="font-semibold text-slate-800 dark:text-slate-200">Spouse Emergency Line</p>
              <p className="text-[11px] text-slate-500">{emergencyContactPhone}</p>
            </div>
          </div>
          <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded">
            Primary Contact
          </span>
        </div>
      </div>
    </div>
  );
};
