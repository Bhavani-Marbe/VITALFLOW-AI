import React from 'react';
import { Appointment } from '../../types/index.js';
import { Calendar, Clock, Video, UserCheck, PlusCircle } from 'lucide-react';

interface UpcomingAppointmentsCardProps {
  appointments?: Appointment[];
  onBookClick: () => void;
  onSelectTab?: (tab: string) => void;
}

export const UpcomingAppointmentsCard: React.FC<UpcomingAppointmentsCardProps> = ({
  appointments = [],
  onBookClick,
  onSelectTab
}) => {
  const upcoming = appointments.filter((a) => a.status === 'Upcoming').slice(0, 2);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Upcoming Appointments</h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Scheduled clinical visits</p>
          </div>
        </div>

        <button
          onClick={onBookClick}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Book Visit</span>
        </button>
      </div>

      {upcoming.length === 0 ? (
        <div className="text-center py-6 border border-dashed border-slate-200 dark:border-slate-700 rounded-xl space-y-2">
          <p className="text-xs text-slate-500 dark:text-slate-400">No upcoming consultations scheduled.</p>
          <button
            onClick={onBookClick}
            className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
          >
            Schedule a consultation now
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {upcoming.map((apt) => (
            <div
              key={apt.id}
              className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-700/60 flex items-center justify-between gap-3"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-blue-600 dark:text-blue-300 font-bold text-sm shrink-0">
                  {apt.type === 'Video Call' ? <Video className="w-5 h-5" /> : <UserCheck className="w-5 h-5" />}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">{apt.doctorName}</h4>
                  <p className="text-[11px] text-blue-600 dark:text-blue-400 font-medium">{apt.doctorSpecialization}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">{apt.reason}</p>
                </div>
              </div>

              <div className="text-right shrink-0">
                <span className="inline-flex items-center space-x-1 text-xs font-bold text-slate-800 dark:text-slate-200">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span>{apt.date}</span>
                </span>
                <span className="block text-[11px] text-slate-500 dark:text-slate-400">{apt.time}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {onSelectTab && (
        <button
          onClick={() => onSelectTab('appointments')}
          className="w-full text-center py-2 text-xs font-bold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 rounded-xl transition-colors"
        >
          View All Consultations & Schedules →
        </button>
      )}
    </div>
  );
};
