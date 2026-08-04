import React from 'react';
import { useAuth } from '../../context/AuthContext.js';
import {
  LayoutDashboard,
  Bot,
  FileSearch,
  Activity,
  Calendar,
  FolderHeart,
  User,
  Bell,
  BarChart3,
  Stethoscope,
  Sparkles,
  ShieldAlert
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  isOpen = false,
  onClose
}) => {
  const { user } = useAuth();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, role: 'All' },
    { id: 'ai-assistant', label: 'AI Health Assistant', icon: Bot, badge: 'Gemini', role: 'All' },
    { id: 'report-analyzer', label: 'AI Report Analyzer', icon: FileSearch, badge: 'Smart', role: 'All' },
    { id: 'vitals', label: 'Vitals & Metrics', icon: Activity, role: 'All' },
    { id: 'appointments', label: 'Appointments', icon: Calendar, role: 'All' },
    { id: 'medical-records', label: 'Medical Records', icon: FolderHeart, role: 'All' },
    { id: 'profile', label: 'Patient Profile', icon: User, role: 'All' },
    { id: 'notifications', label: 'Reminders & Alerts', icon: Bell, role: 'All' },
    { id: 'admin', label: 'Admin Analytics', icon: BarChart3, badge: 'Hospital', role: 'Admin' },
  ];

  const filteredItems = navItems.filter(item => item.role === 'All' || item.role === user?.role || user?.role === 'Admin');

  const handleSelect = (id: string) => {
    onSelectTab(id);
    if (onClose) onClose();
  };

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div
          onClick={() => onClose && onClose()}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 md:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed md:sticky top-16 left-0 z-40 h-[calc(100vh-4rem)] w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-4 space-y-1.5 overflow-y-auto">
          <div className="px-3 py-2 text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            Health Platform
          </div>

          {filteredItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all group ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25 dark:bg-blue-600'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon
                    className={`w-4 h-4 transition-transform group-hover:scale-110 ${
                      isActive ? 'text-white' : 'text-slate-500 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>

                {item.badge && (
                  <span
                    className={`px-1.5 py-0.5 text-[10px] font-bold uppercase rounded-md tracking-wider ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-300 border border-blue-200/50 dark:border-blue-800/50'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Sidebar Footer AI Card */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800">
          <div className="p-3.5 rounded-2xl bg-gradient-to-br from-blue-500/10 via-emerald-500/5 to-indigo-500/10 border border-blue-200/50 dark:border-blue-800/50 space-y-2">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400 animate-pulse" />
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Gemini Medical AI</span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Powered by Google Gemini for health summaries & medical document insights.
            </p>
            <button
              onClick={() => handleSelect('ai-assistant')}
              className="w-full text-center py-1.5 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-semibold transition-colors shadow-sm"
            >
              Ask AI Assistant
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
