import React, { useState, useEffect } from 'react';
import { api } from '../services/api.js';
import { NotificationItem } from '../types/index.js';
import {
  Bell,
  Pill,
  Calendar,
  Droplets,
  Dumbbell,
  CheckCircle2,
  Clock,
  Check,
  PlusCircle,
  Trash2,
  Search
} from 'lucide-react';
import { Modal } from '../components/common/Modal.js';

export const NotificationsPage: React.FC = () => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [filterType, setFilterType] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);

  // New Reminder form state
  const [newTitle, setNewTitle] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [newType, setNewType] = useState<NotificationItem['type']>('Medicine');
  const [newTime, setNewTime] = useState('08:00 AM');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      const data = await api.getNotifications();
      setNotifications(data);
    } catch (err) {
      console.error('Failed to load notifications:', err);
    }
  };

  const handleToggleComplete = async (id: string) => {
    try {
      await api.toggleNotificationComplete(id);
      loadNotifications();
    } catch (err) {
      console.error('Failed to toggle completion:', err);
    }
  };

  const handleDeleteNotification = async (id: string) => {
    try {
      await api.deleteNotification(id);
      loadNotifications();
    } catch (err) {
      console.error('Failed to delete notification:', err);
    }
  };

  const handleAddNotification = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newMessage.trim()) return;
    setIsSubmitting(true);
    try {
      await api.addNotification({
        title: newTitle,
        message: newMessage,
        type: newType,
        time: newTime,
        completed: false,
        read: false,
      });
      setNewTitle('');
      setNewMessage('');
      setIsAddModalOpen(false);
      loadNotifications();
    } catch (err) {
      console.error('Failed to add notification:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getIcon = (type: NotificationItem['type']) => {
    switch (type) {
      case 'Medicine':
        return <Pill className="w-5 h-5 text-teal-600 dark:text-teal-400" />;
      case 'Appointment':
        return <Calendar className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />;
      case 'Water':
        return <Droplets className="w-5 h-5 text-sky-600 dark:text-sky-400" />;
      case 'Exercise':
        return <Dumbbell className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      default:
        return <Bell className="w-5 h-5 text-blue-600 dark:text-blue-400" />;
    }
  };

  const filtered = notifications.filter((item) => {
    const matchesFilter = filterType === 'All' ? true : item.type === filterType;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.message.toLowerCase().includes(q);
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
            <Bell className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900 dark:text-slate-100">Reminders & Alert Notifications</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Timely reminders for medications, clinical visits, hydration goals, and workouts.
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-md shadow-blue-500/20 shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add New Reminder</span>
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white dark:bg-slate-800 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700">
        <div className="flex items-center space-x-1.5 w-full sm:w-auto overflow-x-auto">
          {['All', 'Medicine', 'Appointment', 'Water', 'Exercise'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterType(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                filterType === cat
                  ? 'bg-blue-600 text-white shadow-xs'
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
            placeholder="Search reminders..."
            className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          />
        </div>
      </div>

      {/* List */}
      <div className="space-y-3">
        {filtered.map((item) => (
          <div
            key={item.id}
            className={`p-4 rounded-2xl bg-white dark:bg-slate-800 border transition-all flex items-center justify-between gap-4 ${
              item.completed ? 'opacity-70 border-slate-200 dark:border-slate-700' : 'border-blue-200 dark:border-blue-900/50 shadow-sm'
            }`}
          >
            <div className="flex items-start space-x-3.5">
              <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center shrink-0">
                {getIcon(item.type)}
              </div>

              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <h3 className={`text-xs font-bold ${item.completed ? 'line-through text-slate-400' : 'text-slate-900 dark:text-slate-100'}`}>
                    {item.title}
                  </h3>
                  <span className="px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider rounded bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300">
                    {item.type}
                  </span>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{item.message}</p>
                <span className="text-[10px] text-slate-400 flex items-center space-x-1 font-semibold">
                  <Clock className="w-3 h-3" />
                  <span>Scheduled: {item.time}</span>
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-2 shrink-0">
              <button
                onClick={() => handleToggleComplete(item.id)}
                className={`p-2.5 rounded-xl border text-xs font-bold transition-colors flex items-center space-x-1 ${
                  item.completed
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : 'bg-blue-600 text-white border-transparent hover:bg-blue-700'
                }`}
              >
                <Check className="w-4 h-4" />
                <span className="hidden sm:inline">{item.completed ? 'Done' : 'Mark Done'}</span>
              </button>

              <button
                onClick={() => handleDeleteNotification(item.id)}
                className="p-2.5 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 rounded-xl border border-slate-200 dark:border-slate-700 transition-colors"
                title="Delete Reminder"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Modal */}
      {isAddModalOpen && (
        <Modal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          title="Create Healthcare Reminder"
        >
          <form onSubmit={handleAddNotification} className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Reminder Title</label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. Morning Atorvastatin 20mg"
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Type / Category</label>
                <select
                  value={newType}
                  onChange={(e) => setNewType(e.target.value as any)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                >
                  <option value="Medicine">Medicine</option>
                  <option value="Appointment">Appointment</option>
                  <option value="Water">Water Hydration</option>
                  <option value="Exercise">Exercise / Activity</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Scheduled Time</label>
                <input
                  type="text"
                  required
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  placeholder="e.g. 08:30 AM"
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Instruction / Details</label>
              <textarea
                required
                rows={3}
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Take 1 tablet with warm water after breakfast."
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-700">
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition-colors"
              >
                {isSubmitting ? 'Adding...' : 'Create Reminder'}
              </button>
            </div>
          </form>
        </Modal>
      )}

    </div>
  );
};
