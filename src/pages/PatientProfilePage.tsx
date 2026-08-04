import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext.js';
import { api } from '../services/api.js';
import { PatientProfile, EmergencyContact } from '../types/index.js';
import {
  User,
  Heart,
  AlertTriangle,
  Pill,
  Users,
  Phone,
  Save,
  Plus,
  Trash2,
  CheckCircle2,
  Activity
} from 'lucide-react';

export const PatientProfilePage: React.FC = () => {
  const { profile, updateProfileState } = useAuth();
  const [formData, setFormData] = useState<Partial<PatientProfile>>({});
  const [newAllergy, setNewAllergy] = useState('');
  const [newDisease, setNewDisease] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    if (profile) {
      setFormData(profile);
    }
  }, [profile]);

  const handleSave = async () => {
    setIsSaving(true);
    setSavedSuccess(false);
    try {
      const updated = await api.updatePatientProfile(formData);
      updateProfileState(updated);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      console.error('Failed to save profile:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const addAllergy = () => {
    if (!newAllergy.trim()) return;
    const updated = [...(formData.allergies || []), newAllergy.trim()];
    setFormData({ ...formData, allergies: updated });
    setNewAllergy('');
  };

  const removeAllergy = (idx: number) => {
    const updated = (formData.allergies || []).filter((_, i) => i !== idx);
    setFormData({ ...formData, allergies: updated });
  };

  const addDisease = () => {
    if (!newDisease.trim()) return;
    const updated = [...(formData.diseases || []), newDisease.trim()];
    setFormData({ ...formData, diseases: updated });
    setNewDisease('');
  };

  const removeDisease = (idx: number) => {
    const updated = (formData.diseases || []).filter((_, i) => i !== idx);
    setFormData({ ...formData, diseases: updated });
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
            <User className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900 dark:text-slate-100">Patient Electronic Profile</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Personal biometrics, allergy list, chronic disease history, and emergency contacts.
            </p>
          </div>
        </div>

        <button
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-bold transition-all shadow-md shadow-blue-500/20 shrink-0"
        >
          {savedSuccess ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-emerald-300" />
              <span>Profile Saved!</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>{isSaving ? 'Saving...' : 'Save Profile Changes'}</span>
            </>
          )}
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Basic Biometrics */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center space-x-2">
            <Activity className="w-4 h-4 text-blue-600" />
            <span>Biometric Baseline</span>
          </h3>

          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-slate-500 font-semibold mb-1">Age</label>
              <input
                type="number"
                value={formData.age || ''}
                onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-slate-500 font-semibold mb-1">Gender</label>
              <select
                value={formData.gender || 'Male'}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-500 font-semibold mb-1">Blood Group</label>
              <input
                type="text"
                value={formData.bloodGroup || ''}
                onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-slate-500 font-semibold mb-1">BMI Index</label>
              <div className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-bold text-blue-600">
                {formData.bmi || 24.1} (Normal)
              </div>
            </div>

            <div>
              <label className="block text-slate-500 font-semibold mb-1">Height (cm)</label>
              <input
                type="number"
                value={formData.heightCm || ''}
                onChange={(e) => setFormData({ ...formData, heightCm: Number(e.target.value) })}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-slate-500 font-semibold mb-1">Weight (kg)</label>
              <input
                type="number"
                value={formData.weightKg || ''}
                onChange={(e) => setFormData({ ...formData, weightKg: Number(e.target.value) })}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              />
            </div>
          </div>
        </div>

        {/* Allergies & Flagged Reactivities */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center space-x-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <span>Known Allergies</span>
          </h3>

          <div className="flex gap-2">
            <input
              type="text"
              value={newAllergy}
              onChange={(e) => setNewAllergy(e.target.value)}
              placeholder="Add allergy (e.g. Penicillin, Peanuts)"
              className="flex-1 p-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
            />
            <button
              onClick={addAllergy}
              className="p-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {formData.allergies?.map((allergy, idx) => (
              <span
                key={idx}
                className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-950/60 dark:text-amber-300"
              >
                <span>{allergy}</span>
                <button onClick={() => removeAllergy(idx)} className="hover:text-rose-600">
                  <Trash2 className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Chronic Diagnoses */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center space-x-2">
            <Heart className="w-4 h-4 text-rose-500" />
            <span>Chronic Conditions & Diseases</span>
          </h3>

          <div className="flex gap-2">
            <input
              type="text"
              value={newDisease}
              onChange={(e) => setNewDisease(e.target.value)}
              placeholder="Add condition (e.g. Hypertension)"
              className="flex-1 p-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
            />
            <button
              onClick={addDisease}
              className="p-2 rounded-xl bg-rose-500 hover:bg-rose-600 text-white transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {formData.diseases?.map((disease, idx) => (
              <span
                key={idx}
                className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-800 border border-rose-200 dark:bg-rose-950/60 dark:text-rose-300"
              >
                <span>{disease}</span>
                <button onClick={() => removeDisease(idx)} className="hover:text-rose-600">
                  <Trash2 className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Family History */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center space-x-2">
            <Users className="w-4 h-4 text-indigo-500" />
            <span>Hereditary / Family History</span>
          </h3>

          <ul className="space-y-2 text-xs">
            {formData.familyHistory?.map((fh, idx) => (
              <li key={idx} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-700 text-slate-700 dark:text-slate-300">
                {fh}
              </li>
            ))}
          </ul>
        </div>

      </div>

    </div>
  );
};
