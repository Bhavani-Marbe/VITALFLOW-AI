import React, { useState } from 'react';
import { Modal } from '../common/Modal.js';
import { api } from '../../services/api.js';
import { Sparkles, Upload, FileText, Loader2 } from 'lucide-react';

interface UploadReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const UploadReportModal: React.FC<UploadReportModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [title, setTitle] = useState('Comprehensive Metabolic Panel');
  const [type, setType] = useState('Blood Test');
  const [rawText, setRawText] = useState(`QUEST DIAGNOSTICS LAB REPORT
PATIENT: John Doe
Glucose: 108 mg/dL (High)
Total Cholesterol: 215 mg/dL (High)
HDL: 42 mg/dL
LDL: 142 mg/dL
Triglycerides: 165 mg/dL`);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    if (!title || title === 'Comprehensive Metabolic Panel') {
      setTitle(file.name.replace(/\.[^/.]+$/, ''));
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        setRawText(content);
      }
    };
    reader.readAsText(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await api.addMedicalRecord({
        patientId: 'pat_001',
        title,
        type,
        rawText,
        facilityName: 'Metropolitan Diagnostics Center',
        date: new Date().toISOString().split('T')[0],
      });
      onSuccess();
      onClose();
    } catch (err) {
      console.error('Failed to upload report:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Upload Medical Document to Vault">
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div>
          <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Document File (PDF / Text / Image)</label>
          <div className="relative border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-4 text-center hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
            <input
              type="file"
              accept=".pdf,.txt,.doc,.docx,.png,.jpg,.jpeg"
              onChange={handleFileUpload}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <div className="space-y-1">
              <Upload className="w-6 h-6 text-emerald-600 mx-auto" />
              <p className="font-bold text-slate-700 dark:text-slate-300">
                {fileName ? `Loaded: ${fileName}` : 'Click to select or drag and drop report file'}
              </p>
              <p className="text-[10px] text-slate-400">Supports PDF, TXT, DOCX, and Scanned Lab Images</p>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Document Title</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Report Category</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
          >
            <option value="Blood Test">Blood Test</option>
            <option value="X-Ray">X-Ray Radiograph</option>
            <option value="MRI">MRI Scan</option>
            <option value="Prescription">Prescription</option>
            <option value="Vaccination">Vaccination Record</option>
          </select>
        </div>

        <div>
          <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">
            Raw Lab Text / Clinical Impression
          </label>
          <textarea
            required
            rows={5}
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
          />
        </div>

        <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-800 dark:text-blue-300 flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-blue-600 shrink-0" />
          <span>Gemini Medical AI will automatically extract key parameters and generate plain English summaries.</span>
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
            className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-colors flex items-center space-x-1.5"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Processing & Ingesting...</span>
              </>
            ) : (
              <>
                <Upload className="w-4 h-4" />
                <span>Ingest Report</span>
              </>
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
};
