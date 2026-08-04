import React, { useState } from 'react';
import { useAuth } from './context/AuthContext.js';
import { Header } from './components/common/Header.js';
import { Sidebar } from './components/common/Sidebar.js';
import { Footer } from './components/common/Footer.js';
import { DashboardPage } from './pages/DashboardPage.js';
import { AIHealthAssistantPage } from './pages/AIHealthAssistantPage.js';
import { AIReportAnalyzerPage } from './pages/AIReportAnalyzerPage.js';
import { VitalsTrackingPage } from './pages/VitalsTrackingPage.js';
import { AppointmentsPage } from './pages/AppointmentsPage.js';
import { MedicalRecordsPage } from './pages/MedicalRecordsPage.js';
import { PatientProfilePage } from './pages/PatientProfilePage.js';
import { NotificationsPage } from './pages/NotificationsPage.js';
import { AdminDashboardPage } from './pages/AdminDashboardPage.js';
import { LoginPage } from './pages/LoginPage.js';
import { SignupPage } from './pages/SignupPage.js';
import { LogVitalModal } from './components/modals/LogVitalModal.js';
import { BookAppointmentModal } from './components/modals/BookAppointmentModal.js';
import { UploadReportModal } from './components/modals/UploadReportModal.js';

export function App() {
  const { user, isLoading } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [authView, setAuthView] = useState<'login' | 'signup'>('login');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Modals state
  const [isLogVitalOpen, setIsLogVitalOpen] = useState(false);
  const [isBookAppointmentOpen, setIsBookAppointmentOpen] = useState(false);
  const [isUploadReportOpen, setIsUploadReportOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center space-y-3">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
        <p className="text-xs font-bold text-slate-500">Initializing VitalFlow AI Platform...</p>
      </div>
    );
  }

  if (!user) {
    if (authView === 'login') {
      return <LoginPage onSwitchToSignup={() => setAuthView('signup')} />;
    } else {
      return <SignupPage onSwitchToLogin={() => setAuthView('login')} />;
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      
      {/* Top Header Navigation */}
      <Header
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />

      <div className="flex-1 flex max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 gap-6">
        
        {/* Left Sidebar Navigation */}
        <Sidebar
          activeTab={activeTab}
          onSelectTab={(tab) => {
            setActiveTab(tab);
            setSidebarOpen(false);
          }}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Primary Main Content View */}
        <main className="flex-1 min-w-0">
          {activeTab === 'dashboard' && (
            <DashboardPage
              onSelectTab={setActiveTab}
              onOpenAddVitalModal={() => setIsLogVitalOpen(true)}
              onOpenBookAppointmentModal={() => setIsBookAppointmentOpen(true)}
            />
          )}

          {activeTab === 'ai-assistant' && <AIHealthAssistantPage />}

          {activeTab === 'report-analyzer' && <AIReportAnalyzerPage />}

          {activeTab === 'vitals' && (
            <VitalsTrackingPage onOpenAddModal={() => setIsLogVitalOpen(true)} />
          )}

          {activeTab === 'appointments' && (
            <AppointmentsPage onOpenBookModal={() => setIsBookAppointmentOpen(true)} />
          )}

          {activeTab === 'medical-records' && (
            <MedicalRecordsPage onOpenUploadModal={() => setIsUploadReportOpen(true)} />
          )}

          {activeTab === 'profile' && <PatientProfilePage />}

          {activeTab === 'notifications' && <NotificationsPage />}

          {activeTab === 'admin' && <AdminDashboardPage />}
        </main>

      </div>

      {/* Global Footer */}
      <Footer />

      {/* Interactive Global Modals */}
      <LogVitalModal
        isOpen={isLogVitalOpen}
        onClose={() => setIsLogVitalOpen(false)}
        onSuccess={() => {
          // Toast or refresh
        }}
      />

      <BookAppointmentModal
        isOpen={isBookAppointmentOpen}
        onClose={() => setIsBookAppointmentOpen(false)}
        onSuccess={() => {
          // Toast or refresh
        }}
      />

      <UploadReportModal
        isOpen={isUploadReportOpen}
        onClose={() => setIsUploadReportOpen(false)}
        onSuccess={() => {
          // Toast or refresh
        }}
      />

    </div>
  );
}

export default App;
