import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.js';
import { api } from '../services/api.js';
import { Activity, User, Stethoscope, Users, Lock, Mail, ArrowRight, Check } from 'lucide-react';
import { UserRole } from '../types/index.js';

interface LoginPageProps {
  onSwitchToSignup: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onSwitchToSignup }) => {
  const { login } = useAuth();
  const [email, setEmail] = useState('patient@vitalflow.ai');
  const [password, setPassword] = useState('password123');
  const [role, setRole] = useState<UserRole>('Patient');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [forgotSent, setForgotSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);
    try {
      await login(email, role);
    } catch (err: any) {
      setErrorMsg(err.message || 'Login failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleQuickDemo = async (demoRole: UserRole, demoEmail: string) => {
    setEmail(demoEmail);
    setRole(demoRole);
    setIsSubmitting(true);
    try {
      await login(demoEmail, demoRole);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email) return;
    try {
      await api.forgotPassword(email);
      setForgotSent(true);
      setTimeout(() => setForgotSent(false), 4000);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-3">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-emerald-500 text-white shadow-lg shadow-blue-500/20">
          <Activity className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
          Sign in to VitalFlow AI
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Enterprise Healthcare & AI Patient Monitoring Platform
        </p>
      </div>

      <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-md px-4">
        
        {/* Quick Demo Selector */}
        <div className="bg-blue-50/80 dark:bg-blue-950/40 border border-blue-200/60 dark:border-blue-800/60 rounded-2xl p-3.5 mb-4 text-center space-y-2">
          <p className="text-[11px] font-bold text-blue-900 dark:text-blue-200 uppercase tracking-wider">
            Quick One-Click Demo Access
          </p>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => handleQuickDemo('Patient', 'patient@vitalflow.ai')}
              className="px-2 py-1.5 rounded-lg bg-white dark:bg-slate-800 border text-[11px] font-bold text-emerald-600 dark:text-emerald-400 border-emerald-200 hover:scale-105 transition-transform"
            >
              Patient
            </button>
            <button
              onClick={() => handleQuickDemo('Doctor', 'doctor@vitalflow.ai')}
              className="px-2 py-1.5 rounded-lg bg-white dark:bg-slate-800 border text-[11px] font-bold text-blue-600 dark:text-blue-400 border-blue-200 hover:scale-105 transition-transform"
            >
              Doctor
            </button>
            <button
              onClick={() => handleQuickDemo('Admin', 'admin@vitalflow.ai')}
              className="px-2 py-1.5 rounded-lg bg-white dark:bg-slate-800 border text-[11px] font-bold text-indigo-600 dark:text-indigo-400 border-indigo-200 hover:scale-105 transition-transform"
            >
              Admin
            </button>
          </div>
        </div>

        {/* Form Container */}
        <div className="bg-white dark:bg-slate-900 py-8 px-6 shadow-xl rounded-2xl border border-slate-200 dark:border-slate-800 space-y-6">
          
          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-50 text-rose-700 text-xs font-semibold">
              {errorMsg}
            </div>
          )}

          {forgotSent && (
            <div className="p-3 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-semibold flex items-center space-x-1.5">
              <Check className="w-4 h-4" />
              <span>Password reset instructions sent to email!</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            
            {/* Role Radio Pills */}
            <div>
              <label className="block text-slate-700 dark:text-slate-300 font-bold mb-2">Portal Access Role</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { r: 'Patient', icon: User },
                  { r: 'Doctor', icon: Stethoscope },
                  { r: 'Admin', icon: Users },
                ].map(({ r, icon: Icon }) => (
                  <button
                    type="button"
                    key={r}
                    onClick={() => setRole(r as UserRole)}
                    className={`py-2 px-2 rounded-xl border flex items-center justify-center space-x-1 font-bold text-[11px] transition-colors ${
                      role === r
                        ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{r}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-slate-700 dark:text-slate-300 font-bold">Password</label>
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="text-[11px] font-semibold text-blue-600 hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition-all shadow-md shadow-blue-500/20 flex items-center justify-center space-x-2"
            >
              <span>{isSubmitting ? 'Authenticating...' : 'Sign In'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="text-center pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
            <span className="text-slate-500">Don't have an account? </span>
            <button
              onClick={onSwitchToSignup}
              className="font-bold text-blue-600 dark:text-blue-400 hover:underline"
            >
              Register New Profile
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
