import React, { useState, useEffect } from 'react';
import { api } from '../services/api.js';
import { MedicalRecord } from '../types/index.js';
import {
  FolderHeart,
  FileText,
  Upload,
  Sparkles,
  Eye,
  Calendar,
  CheckCircle,
  PlusCircle,
  Search,
  Trash2
} from 'lucide-react';
import { Modal } from '../components/common/Modal.js';

interface MedicalRecordsPageProps {
  onOpenUploadModal: () => void;
}

export const MedicalRecordsPage: React.FC<MedicalRecordsPageProps> = ({ onOpenUploadModal }) => {
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [filterType, setFilterType] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedRecord, setSelectedRecord] = useState<MedicalRecord | null>(null);

  useEffect(() => {
    loadRecords();
  }, []);

  const loadRecords = async () => {
    try {
      const data = await api.getMedicalRecords();
      setRecords(data);
    } catch (err) {
      console.error('Failed to load medical records:', err);
    }
  };

  const handleDeleteRecord = async (id: string) => {
    try {
      await api.deleteMedicalRecord(id);
      loadRecords();
      if (selectedRecord?.id === id) {
        setSelectedRecord(null);
      }
    } catch (err) {
      console.error('Failed to delete medical record:', err);
    }
  };

  const categories = ['All', 'Blood Test', 'X-Ray', 'MRI', 'Prescription', 'Vaccination'];

  const filtered = records.filter((r) => {
    const matchesCategory = filterType === 'All' ? true : r.type === filterType;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      r.title.toLowerCase().includes(q) ||
      (r.summary && r.summary.toLowerCase().includes(q)) ||
      (r.facilityName && r.facilityName.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-600 flex items-center justify-center text-white shadow-md shadow-emerald-500/20">
            <FolderHeart className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900 dark:text-slate-100">Medical Records Vault</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              HIPAA compliant digital vault for blood tests, X-Rays, MRIs, and prescriptions.
            </p>
          </div>
        </div>

        <button
          onClick={onOpenUploadModal}
          className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-md shadow-emerald-500/20 shrink-0"
        >
          <Upload className="w-4 h-4" />
          <span>Upload New Report</span>
        </button>
      </div>

      {/* Category Pills & Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white dark:bg-slate-800 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700">
        <div className="flex items-center space-x-2 w-full sm:w-auto overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterType(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                filterType === cat
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search records or facility..."
            className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
          />
        </div>
      </div>

      {/* Records Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((record) => (
          <div
            key={record.id}
            className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-3 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300">
                  {record.type}
                </span>
                <span className="flex items-center space-x-1 text-xs text-slate-400 font-medium">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{record.date}</span>
                </span>
              </div>

              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">{record.title}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                {record.summary || 'Lab document processed.'}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
              <span className="text-[11px] font-semibold text-slate-400">
                Facility: {record.facilityName || 'Diagnostic Lab'}
              </span>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setSelectedRecord(record)}
                  className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-800 dark:text-slate-200 text-xs font-bold transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Summary</span>
                </button>

                <button
                  onClick={() => handleDeleteRecord(record.id)}
                  className="p-1.5 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 rounded-xl transition-colors"
                  title="Delete Record"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      {selectedRecord && (
        <Modal
          isOpen={!!selectedRecord}
          onClose={() => setSelectedRecord(null)}
          title={selectedRecord.title}
        >
          <div className="space-y-4 text-xs">
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/60 leading-relaxed">
              <span className="font-bold text-emerald-900 dark:text-emerald-300">AI Summary:</span> {selectedRecord.summary}
            </div>

            {selectedRecord.keyFindings && (
              <div className="space-y-1.5">
                <h4 className="font-bold text-slate-900 dark:text-slate-100">Key Parameters:</h4>
                <ul className="list-disc list-inside space-y-1 text-slate-700 dark:text-slate-300">
                  {selectedRecord.keyFindings.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>
            )}

            {selectedRecord.rawText && (
              <div className="space-y-1.5">
                <h4 className="font-bold text-slate-900 dark:text-slate-100">Raw Extracted Text:</h4>
                <pre className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900 text-[11px] font-mono whitespace-pre-wrap text-slate-700 dark:text-slate-300 max-h-48 overflow-y-auto">
                  {selectedRecord.rawText}
                </pre>
              </div>
            )}
          </div>
        </Modal>
      )}

    </div>
  );
};
