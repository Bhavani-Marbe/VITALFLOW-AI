import React, { useState } from 'react';
import { Modal } from '../common/Modal.js';
import { api } from '../../services/api.js';
import { Calendar, Clock, Video, UserCheck, Stethoscope } from 'lucide-react';

interface BookAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const BookAppointmentModal: React.FC<BookAppointmentModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [doctorId, setDoctorId] = useState('doc_101');
  const [doctorName, setDoctorName] = useState('Dr. Sarah Jenkins');
  const [doctorSpecialization, setDoctorSpecialization] = useState('Cardiology');
  const [date, setDate] = useState('2026-08-10');
  const [time, setTime] = useState('10:00 AM');
  const [type, setType] = useState<'In-Person' | 'Video Call'>('Video Call');
  const [reason, setReason] = useState('Routine cardiovascular checkup and blood pressure review.');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const doctorsList = [
    { id: 'doc_101', name: 'Dr. Sarah Jenkins', spec: 'Cardiology' },
    { id: 'doc_102', name: 'Dr. Marcus Vance', spec: 'Endocrinology' },
    { id: 'doc_103', name: 'Dr. Elena Rostova', spec: 'Internal Medicine' },
    { id: 'doc_104', name: 'Dr. David Chen', spec: 'Pulmonology' },
  ];

  const handleDoctorChange = (id: string) => {
    const found = doctorsList.find((d) => d.id === id);
    if (found) {
      setDoctorId(found.id);
      setDoctorName(found.name);
      setDoctorSpecialization(found.spec);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await api.bookAppointment({
        doctorId,
        doctorName,
        doctorSpecialization,
        date,
        time,
        type,
        reason,
        status: 'Upcoming',
      });
      onSuccess();
      onClose();
    } catch (err) {
      console.error('Failed to book appointment:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Book Medical Consultation">
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div>
          <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Select Specialist</label>
          <select
            value={doctorId}
            onChange={(e) => handleDoctorChange(e.target.value)}
            className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-medium"
          >
            {doctorsList.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} — {d.spec}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Appointment Date</label>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Time Slot</label>
            <select
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
            >
              <option value="09:00 AM">09:00 AM</option>
              <option value="10:00 AM">10:00 AM</option>
              <option value="11:30 AM">11:30 AM</option>
              <option value="02:00 PM">02:00 PM</option>
              <option value="04:15 PM">04:15 PM</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Consultation Format</label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setType('Video Call')}
              className={`py-2 px-3 rounded-xl border flex items-center justify-center space-x-2 font-bold ${
                type === 'Video Call' ? 'bg-blue-600 text-white border-blue-600' : 'bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              <Video className="w-4 h-4" />
              <span>Telehealth Video</span>
            </button>
            <button
              type="button"
              onClick={() => setType('In-Person')}
              className={`py-2 px-3 rounded-xl border flex items-center justify-center space-x-2 font-bold ${
                type === 'In-Person' ? 'bg-blue-600 text-white border-blue-600' : 'bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              <span>In-Person Visit</span>
            </button>
          </div>
        </div>

        <div>
          <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Chief Complaint / Reason</label>
          <textarea
            required
            rows={3}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
          />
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
            {isSubmitting ? 'Confirming...' : 'Book Appointment'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
