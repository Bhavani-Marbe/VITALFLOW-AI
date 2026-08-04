import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext.js';
import { api } from '../services/api.js';
import { VitalReading, Appointment, AIInsight, Medication, NotificationItem } from '../types/index.js';
import { HealthScoreGauge } from '../components/dashboard/HealthScoreGauge.js';
import { VitalsSummaryCard } from '../components/dashboard/VitalsSummaryCard.js';
import { UpcomingAppointmentsCard } from '../components/dashboard/UpcomingAppointmentsCard.js';
import { AIInsightsCard } from '../components/dashboard/AIInsightsCard.js';
import { MedicinesCard } from '../components/dashboard/MedicinesCard.js';
import { EmergencyAlertsCard } from '../components/dashboard/EmergencyAlertsCard.js';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner.js';
import { Activity, Stethoscope, Users, Calendar, Bot, FileText, Sparkles, TrendingUp } from 'lucide-react';

interface DashboardPageProps {
  onSelectTab: (tab: string) => void;
  onOpenAddVitalModal: () => void;
  onOpenBookAppointmentModal: () => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  onSelectTab,
  onOpenAddVitalModal,
  onOpenBookAppointmentModal,
}) => {
  const { user, profile } = useAuth();
  const [vitals, setVitals] = useState<VitalReading[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [vitalsData, appointmentsData, insightsData] = await Promise.all([
          api.getVitals(),
          api.getAppointments(),
          api.getAIInsights(),
        ]);
        setVitals(vitalsData);
        setAppointments(appointmentsData);
        setInsights(insightsData);
      } catch (err) {
        console.error('Failed to load dashboard data:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  return (
    <div className="space-y-6">
      
      {/* Welcome Hero Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-600 text-white shadow-xl shadow-blue-500/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold uppercase tracking-wider text-white">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Healthcare Active</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            Welcome back, {user?.name || 'John'}!
          </h1>
          <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed">
            Your cardiovascular and metabolic vital indicators are stable. Gemini AI has prepared 3 updated wellness insights for your morning review.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          <button
            onClick={() => onSelectTab('ai-assistant')}
            className="px-4 py-2.5 rounded-xl bg-white text-blue-700 font-bold text-xs hover:bg-blue-50 transition-all shadow-sm flex items-center space-x-2"
          >
            <Bot className="w-4 h-4 text-blue-600" />
            <span>AI Assistant</span>
          </button>
          <button
            onClick={onOpenAddVitalModal}
            className="px-4 py-2.5 rounded-xl bg-blue-500/30 hover:bg-blue-500/40 border border-white/20 text-white font-bold text-xs transition-all backdrop-blur-md flex items-center space-x-2"
          >
            <Activity className="w-4 h-4" />
            <span>Log Vitals</span>
          </button>
        </div>
      </div>

      {/* Safety Disclaimer */}
      <DisclaimerBanner />

      {/* Primary Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column (2 Cols wide on desktop) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Health Index Gauge */}
          <HealthScoreGauge />

          {/* Vitals Snapshot */}
          <VitalsSummaryCard vitals={vitals} onOpenAddModal={onOpenAddVitalModal} />

          {/* AI Insights */}
          <AIInsightsCard insights={insights} onOpenAssistant={() => onSelectTab('ai-assistant')} />

        </div>

        {/* Right Column (1 Col wide on desktop) */}
        <div className="space-y-6">
          
          {/* Emergency Contacts & Response */}
          <EmergencyAlertsCard
            primaryDoctorName={profile?.primaryDoctorName || 'Dr. Sarah Jenkins'}
            emergencyContactPhone={profile?.emergencyContacts?.[0]?.phone || '+1 (555) 321-7654'}
          />

          {/* Upcoming Appointments */}
          <UpcomingAppointmentsCard
            appointments={appointments}
            onBookClick={onOpenBookAppointmentModal}
            onSelectTab={onSelectTab}
          />

          {/* Daily Medicines */}
          <MedicinesCard medications={profile?.medications || []} />

        </div>

      </div>

    </div>
  );
};
