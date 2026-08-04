import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext.js';
import { useTheme } from '../../context/ThemeContext.js';
import {
  Activity,
  Bell,
  Sun,
  Moon,
  User,
  LogOut,
  ShieldAlert,
  Stethoscope,
  Users,
  ChevronDown,
  Menu,
  X
} from 'lucide-react';
import { UserRole } from '../../types/index.js';

interface HeaderProps {
  activeTab?: string;
  onSelectTab?: (tab: string) => void;
  onToggleSidebar?: () => void;
  toggleMobileMenu?: () => void;
  unreadNotificationCount?: number;
  onOpenNotifications?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  onToggleSidebar,
  toggleMobileMenu,
  unreadNotificationCount = 1,
  onOpenNotifications
}) => {
  const { user, switchRole, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const roles: { role: UserRole; label: string; icon: any; color: string }[] = [
    { role: 'Patient', label: 'Patient View', icon: User, color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800' },
    { role: 'Doctor', label: 'Doctor Portal', icon: Stethoscope, color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800' },
    { role: 'Admin', label: 'Hospital Admin', icon: Users, color: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800' },
  ];

  const currentRoleObj = roles.find((r) => r.role === (user?.role || 'Patient')) || roles[0];

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Left: Mobile Menu Button & Brand Logo */}
        <div className="flex items-center space-x-3">
          <button
            onClick={onToggleSidebar || toggleMobileMenu}
            className="md:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none"
            aria-label="Toggle Navigation"
          >
            <Menu className="w-6 h-6" />
          </button>

          <button
            onClick={() => onSelectTab?.('dashboard')}
            className="flex items-center space-x-2.5 group text-left"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-emerald-500 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-600 dark:from-blue-400 dark:to-emerald-400 bg-clip-text text-transparent">
                VitalFlow <span className="text-blue-600 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-blue-50 dark:bg-emerald-950/50 border border-blue-200/50 dark:border-emerald-800/50 ml-1">AI</span>
              </span>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium hidden sm:block">Healthcare & Patient Monitoring</p>
            </div>
          </button>
        </div>

        {/* Right: Role Switcher, Theme Toggle, Notifications & Profile */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          
          {/* Quick Role Switcher */}
          <div className="relative">
            <button
              onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all ${currentRoleObj.color}`}
              title="Switch user role for testing"
            >
              <currentRoleObj.icon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{currentRoleObj.label}</span>
              <span className="sm:hidden">{currentRoleObj.role}</span>
              <ChevronDown className="w-3 h-3 opacity-70" />
            </button>

            {roleDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 py-1.5 z-50 animate-in fade-in zoom-in-95">
                <div className="px-3 py-1.5 border-b border-slate-100 dark:border-slate-700 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  Switch Active Role
                </div>
                {roles.map((r) => (
                  <button
                    key={r.role}
                    onClick={() => {
                      switchRole(r.role);
                      setRoleDropdownOpen(false);
                    }}
                    className={`w-full flex items-center space-x-2.5 px-3 py-2 text-xs text-left hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors ${
                      user?.role === r.role ? 'font-bold text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-900/20' : 'text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    <r.icon className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                    <span>{r.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Theme Switcher */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Toggle Theme"
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
          >
            {theme === 'light' ? <Moon className="w-5 h-5 text-slate-700" /> : <Sun className="w-5 h-5 text-amber-400" />}
          </button>

          {/* Notifications Trigger */}
          <button
            onClick={onOpenNotifications || (() => onSelectTab?.('notifications'))}
            className="relative p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Notifications & Reminders"
          >
            <Bell className="w-5 h-5" />
            {unreadNotificationCount > 0 && (
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-white dark:ring-slate-900 animate-pulse" />
            )}
          </button>

          {/* User Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setUserDropdownOpen(!userDropdownOpen)}
              className="flex items-center space-x-2 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <img
                src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80'}
                alt={user?.name}
                className="w-8 h-8 rounded-lg object-cover ring-2 ring-blue-500/30"
              />
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 hidden md:block">
                {user?.name}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden md:block" />
            </button>

            {userDropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 py-2 z-50">
                <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-700">
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-100">{user?.name}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{user?.email}</p>
                  <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
                    Role: {user?.role}
                  </span>
                </div>
                <button
                  onClick={() => {
                    onSelectTab?.('profile');
                    setUserDropdownOpen(false);
                  }}
                  className="w-full flex items-center space-x-2.5 px-4 py-2 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/50 text-left"
                >
                  <User className="w-4 h-4 text-slate-400" />
                  <span>My Profile & Health Info</span>
                </button>
                <button
                  onClick={() => {
                    logout();
                    setUserDropdownOpen(false);
                  }}
                  className="w-full flex items-center space-x-2.5 px-4 py-2 text-xs text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-left transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </header>
  );
};
