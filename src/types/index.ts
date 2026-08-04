export type UserRole = 'Patient' | 'Doctor' | 'Admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  specialization?: string; // For Doctors
  hospitalName?: string;
  phone?: string;
  createdAt: string;
}

export interface PatientProfile {
  id: string;
  userId: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  bloodGroup: string;
  heightCm: number;
  weightKg: number;
  bmi: number;
  allergies: string[];
  diseases: string[];
  medications: Medication[];
  familyHistory: string[];
  emergencyContacts: EmergencyContact[];
  primaryDoctorId?: string;
  primaryDoctorName?: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  relation: string;
  phone: string;
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  timing: string; // e.g. "8:00 AM, 8:00 PM"
  startDate: string;
  endDate?: string;
  active: boolean;
  notes?: string;
}

export interface VitalReading {
  id: string;
  patientId: string;
  timestamp: string;
  systolicBp: number; // mmHg
  diastolicBp: number; // mmHg
  heartRate: number; // bpm
  oxygenSaturation: number; // SpO2 %
  temperature: number; // °C
  weightKg: number;
  sleepHours: number;
  waterIntakeMl: number;
  notes?: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialization: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  type: 'In-Person' | 'Video Call' | 'Follow-up';
  status: 'Upcoming' | 'Completed' | 'Cancelled' | 'Pending';
  reason: string;
  notes?: string;
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  title: string;
  type: 'Blood Test' | 'X-Ray' | 'MRI' | 'Prescription' | 'Vaccination' | 'Lab Report' | 'Other';
  date: string;
  doctorName?: string;
  facilityName?: string;
  fileUrl?: string;
  rawText?: string;
  summary?: string;
  keyFindings?: string[];
  medicalTerms?: { term: string; explanation: string }[];
  riskFactors?: string[];
  followUpSuggestions?: string[];
}

export interface NotificationItem {
  id: string;
  userId: string;
  type: 'Medicine' | 'Appointment' | 'Water' | 'Exercise' | 'System';
  title: string;
  message: string;
  time: string;
  read: boolean;
  completed?: boolean;
}

export interface HealthScoreBreakdown {
  score: number; // 0-100
  cardiovascular: number;
  metabolic: number;
  sleepQuality: number;
  activityLevel: number;
  status: 'Optimal' | 'Good' | 'Needs Attention' | 'Warning';
  summary: string;
}

export interface AIInsight {
  id: string;
  category: 'Cardiovascular' | 'Nutrition' | 'Sleep' | 'Medication' | 'Preventive';
  severity: 'low' | 'medium' | 'high';
  title: string;
  description: string;
  actionItem: string;
  date: string;
}

export interface AdminStats {
  totalPatients: number;
  totalDoctors: number;
  totalAppointments: number;
  todayAppointments: number;
  monthlyRevenue: number;
  occupancyRate: number;
  criticalAlertsCount: number;
  revenueTrend: { month: string; amount: number }[];
  departmentStats: { name: string; patients: number; doctors: number }[];
  appointmentStatusCounts: { status: string; count: number }[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  category?: string;
  suggestedQuestions?: string[];
}
