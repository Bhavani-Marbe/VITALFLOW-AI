import {
  User,
  PatientProfile,
  VitalReading,
  Appointment,
  MedicalRecord,
  NotificationItem,
  AIInsight,
  AdminStats,
  ChatMessage,
} from '../types/index.js';

const API_BASE = '/api';

function getAuthHeader(): Record<string, string> {
  const token = localStorage.getItem('vitalflow_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const headers = {
    'Content-Type': 'application/json',
    ...getAuthHeader(),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ error: 'An unexpected error occurred' }));
    throw new Error(errorData.error || `HTTP error ${response.status}`);
  }

  return response.json();
}

export const api = {
  // Auth
  login: (credentials: { email: string; password?: string; role?: string }) =>
    request<{ token: string; user: User; profile: PatientProfile | null }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),

  signup: (userData: any) =>
    request<{ token: string; user: User; profile: PatientProfile | null }>('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),

  forgotPassword: (email: string) =>
    request<{ message: string }>('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),

  getMe: () => request<{ user: User; profile: PatientProfile | null }>('/auth/me'),

  // Patient Profile
  getPatientProfile: () => request<PatientProfile>('/patients/profile'),
  updatePatientProfile: (profile: Partial<PatientProfile>) =>
    request<PatientProfile>('/patients/profile', {
      method: 'PUT',
      body: JSON.stringify(profile),
    }),

  // Vitals
  getVitals: () => request<VitalReading[]>('/vitals'),
  addVitalReading: (reading: Omit<VitalReading, 'id' | 'patientId' | 'timestamp'>) =>
    request<VitalReading>('/vitals', {
      method: 'POST',
      body: JSON.stringify(reading),
    }),
  deleteVitalReading: (id: string) =>
    request<{ success: boolean }>(`/vitals/${id}`, {
      method: 'DELETE',
    }),

  // Appointments
  getAppointments: () => request<Appointment[]>('/appointments'),
  bookAppointment: (apt: Partial<Appointment>) =>
    request<Appointment>('/appointments', {
      method: 'POST',
      body: JSON.stringify(apt),
    }),
  updateAppointment: (id: string, apt: Partial<Appointment>) =>
    request<Appointment>(`/appointments/${id}`, {
      method: 'PUT',
      body: JSON.stringify(apt),
    }),
  updateAppointmentStatus: (id: string, status: Appointment['status']) =>
    request<Appointment>(`/appointments/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
  deleteAppointment: (id: string) =>
    request<{ success: boolean }>(`/appointments/${id}`, {
      method: 'DELETE',
    }),

  // Medical Records
  getMedicalRecords: () => request<MedicalRecord[]>('/records'),
  addMedicalRecord: (record: Omit<MedicalRecord, 'id'>) =>
    request<MedicalRecord>('/records', {
      method: 'POST',
      body: JSON.stringify(record),
    }),
  deleteMedicalRecord: (id: string) =>
    request<{ success: boolean }>(`/records/${id}`, {
      method: 'DELETE',
    }),

  // Notifications
  getNotifications: () => request<NotificationItem[]>('/notifications'),
  addNotification: (item: Omit<NotificationItem, 'id' | 'userId'>) =>
    request<NotificationItem>('/notifications', {
      method: 'POST',
      body: JSON.stringify(item),
    }),
  updateNotification: (id: string, updates: Partial<NotificationItem>) =>
    request<NotificationItem>(`/notifications/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    }),
  deleteNotification: (id: string) =>
    request<{ success: boolean }>(`/notifications/${id}`, {
      method: 'DELETE',
    }),
  toggleNotificationComplete: (id: string) =>
    request<{ success: boolean }>(`/notifications/${id}/complete`, {
      method: 'PATCH',
    }),
  markNotificationRead: (id: string) =>
    request<{ success: boolean }>(`/notifications/${id}/read`, {
      method: 'PATCH',
    }),

  // AI Insights & Services
  getAIInsights: () => request<AIInsight[]>('/ai/insights'),
  chatWithAI: (message: string, history: ChatMessage[]) =>
    request<{ reply: string }>('/ai/chat', {
      method: 'POST',
      body: JSON.stringify({ message, history }),
    }),
  analyzeReport: (rawText: string, reportType?: string) =>
    request<Partial<MedicalRecord>>('/ai/analyze-report', {
      method: 'POST',
      body: JSON.stringify({ rawText, reportType }),
    }),

  // Admin
  getAdminStats: () => request<AdminStats>('/admin/stats'),
};
