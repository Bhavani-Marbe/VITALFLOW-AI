import React, { useState } from 'react';
import { Modal } from '../common/Modal.js';
import { api } from '../../services/api.js';
import { Activity, PlusCircle } from 'lucide-react';

interface LogVitalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const LogVitalModal: React.FC<LogVitalModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [systolicBp, setSystolicBp] = useState(120);
  const [diastolicBp, setDiastolicBp] = useState(80);
  const [heartRate, setHeartRate] = useState(72);
  const [oxygenSaturation, setOxygenSaturation] = useState(98);
  const [temperature, setTemperature] = useState(36.6);
  const [weightKg, setWeightKg] = useState(76.5);
  const [sleepHours, setSleepHours] = useState(7.5);
  const [waterIntakeMl, setWaterIntakeMl] = useState(2400);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await api.addVitalReading({
        systolicBp,
        diastolicBp,
        heartRate,
        oxygenSaturation,
        temperature,
        weightKg,
        sleepHours,
        waterIntakeMl,
      });
      onSuccess();
      onClose();
    } catch (err) {
      console.error('Failed to log vitals:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Log Daily Vitals Reading">
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Systolic BP (mmHg)</label>
            <input
              type="number"
              required
              value={systolicBp}
              onChange={(e) => setSystolicBp(Number(e.target.value))}
              className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Diastolic BP (mmHg)</label>
            <input
              type="number"
              required
              value={diastolicBp}
              onChange={(e) => setDiastolicBp(Number(e.target.value))}
              className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Heart Rate (bpm)</label>
            <input
              type="number"
              required
              value={heartRate}
              onChange={(e) => setHeartRate(Number(e.target.value))}
              className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Oxygen SpO2 (%)</label>
            <input
              type="number"
              required
              value={oxygenSaturation}
              onChange={(e) => setOxygenSaturation(Number(e.target.value))}
              className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Body Temperature (°C)</label>
            <input
              type="number"
              step="0.1"
              required
              value={temperature}
              onChange={(e) => setTemperature(Number(e.target.value))}
              className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Weight (kg)</label>
            <input
              type="number"
              step="0.1"
              required
              value={weightKg}
              onChange={(e) => setWeightKg(Number(e.target.value))}
              className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-700">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 font-semibold"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition-colors"
          >
            {isSubmitting ? 'Saving...' : 'Log Vitals'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
