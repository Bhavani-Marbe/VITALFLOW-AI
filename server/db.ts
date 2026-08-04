import { User, PatientProfile, VitalReading, Appointment, MedicalRecord, NotificationItem, AIInsight, AdminStats } from '../src/types/index.js';

// Pre-seeded Demo Data for Instant Exploration & Testability
const DEMO_USERS: User[] = [
  {
    id: 'usr_pat_1',
    name: 'John Doe',
    email: 'patient@vitalflow.ai',
    role: 'Patient',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
    phone: '+1 (555) 234-5678',
    createdAt: '2025-01-10T08:00:00Z',
  },
  {
    id: 'usr_doc_1',
    name: 'Dr. Sarah Jenkins',
    email: 'doctor@vitalflow.ai',
    role: 'Doctor',
    specialization: 'Cardiologist',
    hospitalName: 'Metropolitan General Hospital',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=250&q=80',
    phone: '+1 (555) 876-5432',
    createdAt: '2024-11-15T08:00:00Z',
  },
  {
    id: 'usr_adm_1',
    name: 'Eleanor Vance',
    email: 'admin@vitalflow.ai',
    role: 'Admin',
    hospitalName: 'Metropolitan Health Network',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80',
    phone: '+1 (555) 999-0011',
    createdAt: '2024-08-01T08:00:00Z',
  }
];

const DEMO_PATIENT_PROFILES: PatientProfile[] = [
  {
    id: 'pat_prof_1',
    userId: 'usr_pat_1',
    name: 'John Doe',
    age: 42,
    gender: 'Male',
    bloodGroup: 'O+',
    heightCm: 178,
    weightKg: 76.5,
    bmi: 24.1,
    allergies: ['Penicillin', 'Dust Mites'],
    diseases: ['Mild Essential Hypertension', 'Seasonal Asthma'],
    medications: [
      {
        id: 'med_1',
        name: 'Lisinopril',
        dosage: '10mg',
        frequency: 'Once daily',
        timing: '08:00 AM',
        startDate: '2025-02-01',
        active: true,
        notes: 'Take after breakfast with water'
      },
      {
        id: 'med_2',
        name: 'Albuterol Inhaler',
        dosage: '90mcg/actuation',
        frequency: 'As needed',
        timing: 'PRN',
        startDate: '2024-05-10',
        active: true,
        notes: '2 puffs before exercise or during shortness of breath'
      }
    ],
    familyHistory: ['Father: Type 2 Diabetes', 'Mother: Hypertension', 'Maternal Grandfather: Coronary Artery Disease'],
    emergencyContacts: [
      { id: 'ec_1', name: 'Martha Doe', relation: 'Spouse', phone: '+1 (555) 321-7654' },
      { id: 'ec_2', name: 'Robert Doe', relation: 'Brother', phone: '+1 (555) 432-8765' }
    ],
    primaryDoctorId: 'usr_doc_1',
    primaryDoctorName: 'Dr. Sarah Jenkins'
  }
];

const DEMO_VITALS: VitalReading[] = [
  { id: 'v_1', patientId: 'usr_pat_1', timestamp: '2026-08-03T08:00:00Z', systolicBp: 122, diastolicBp: 81, heartRate: 72, oxygenSaturation: 98, temperature: 36.6, weightKg: 76.5, sleepHours: 7.5, waterIntakeMl: 2400 },
  { id: 'v_2', patientId: 'usr_pat_1', timestamp: '2026-08-02T08:00:00Z', systolicBp: 124, diastolicBp: 82, heartRate: 75, oxygenSaturation: 97, temperature: 36.7, weightKg: 76.8, sleepHours: 6.8, waterIntakeMl: 2100 },
  { id: 'v_3', patientId: 'usr_pat_1', timestamp: '2026-08-01T08:00:00Z', systolicBp: 119, diastolicBp: 79, heartRate: 69, oxygenSaturation: 99, temperature: 36.5, weightKg: 76.4, sleepHours: 8.0, waterIntakeMl: 2800 },
  { id: 'v_4', patientId: 'usr_pat_1', timestamp: '2026-07-31T08:00:00Z', systolicBp: 128, diastolicBp: 84, heartRate: 78, oxygenSaturation: 98, temperature: 36.8, weightKg: 77.0, sleepHours: 6.2, waterIntakeMl: 1800 },
  { id: 'v_5', patientId: 'usr_pat_1', timestamp: '2026-07-30T08:00:00Z', systolicBp: 120, diastolicBp: 80, heartRate: 71, oxygenSaturation: 98, temperature: 36.6, weightKg: 76.6, sleepHours: 7.2, waterIntakeMl: 2500 },
  { id: 'v_6', patientId: 'usr_pat_1', timestamp: '2026-07-29T08:00:00Z', systolicBp: 125, diastolicBp: 83, heartRate: 74, oxygenSaturation: 97, temperature: 36.7, weightKg: 76.9, sleepHours: 7.0, waterIntakeMl: 2200 },
  { id: 'v_7', patientId: 'usr_pat_1', timestamp: '2026-07-28T08:00:00Z', systolicBp: 121, diastolicBp: 80, heartRate: 70, oxygenSaturation: 99, temperature: 36.6, weightKg: 76.5, sleepHours: 7.8, waterIntakeMl: 2600 }
];

const DEMO_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt_1',
    patientId: 'usr_pat_1',
    patientName: 'John Doe',
    doctorId: 'usr_doc_1',
    doctorName: 'Dr. Sarah Jenkins',
    doctorSpecialization: 'Cardiologist',
    date: '2026-08-10',
    time: '10:30 AM',
    type: 'In-Person',
    status: 'Upcoming',
    reason: 'Quarterly Cardiovascular Follow-up & BP Monitoring Check',
    notes: 'Please bring latest home blood pressure log.'
  },
  {
    id: 'apt_2',
    patientId: 'usr_pat_1',
    patientName: 'John Doe',
    doctorId: 'usr_doc_2',
    doctorName: 'Dr. Michael Chang',
    doctorSpecialization: 'Pulmonologist',
    date: '2026-08-22',
    time: '02:00 PM',
    type: 'Video Call',
    status: 'Upcoming',
    reason: 'Asthma Inhaler Renewal & Peak Flow Review',
    notes: 'Telehealth link will be sent 15 mins prior.'
  },
  {
    id: 'apt_3',
    patientId: 'usr_pat_1',
    patientName: 'John Doe',
    doctorId: 'usr_doc_1',
    doctorName: 'Dr. Sarah Jenkins',
    doctorSpecialization: 'Cardiologist',
    date: '2026-05-12',
    time: '11:00 AM',
    type: 'In-Person',
    status: 'Completed',
    reason: 'ECG Routine Screening',
    notes: 'Normal Sinus Rhythm recorded. Continued Lisinopril 10mg.'
  }
];

const DEMO_MEDICAL_RECORDS: MedicalRecord[] = [
  {
    id: 'rec_1',
    patientId: 'usr_pat_1',
    title: 'Comprehensive Lipid & Blood Panel Report',
    type: 'Blood Test',
    date: '2026-07-15',
    doctorName: 'Dr. Sarah Jenkins',
    facilityName: 'Quest Diagnostics Regional Lab',
    summary: 'Metabolic panel and lipid profile demonstrate optimal glycemic control and healthy cholesterol levels.',
    keyFindings: [
      'Total Cholesterol: 182 mg/dL (Desirable < 200)',
      'HDL Cholesterol: 54 mg/dL (Optimal > 40)',
      'LDL Cholesterol: 104 mg/dL (Near Optimal)',
      'Fasting Plasma Glucose: 92 mg/dL (Normal 70-99)',
      'HbA1c: 5.4% (Normal < 5.7%)',
      'eGFR: 98 mL/min/1.73m2 (Excellent renal clearance)'
    ],
    medicalTerms: [
      { term: 'Lipid Panel', explanation: 'A blood test measuring total cholesterol, LDL, HDL, and triglycerides.' },
      { term: 'HbA1c', explanation: 'Glycated hemoglobin test showing average blood sugar levels over the past 3 months.' },
      { term: 'eGFR', explanation: 'Estimated Glomerular Filtration Rate indicating how well kidneys filter waste.' }
    ],
    riskFactors: ['Mild elevation in triglycerides (148 mg/dL) close to borderline 150 mg/dL threshold.'],
    followUpSuggestions: [
      'Maintain dietary fiber intake above 30g daily.',
      'Re-check lipid panel in 12 months.',
      'Continue current 150 minutes/week moderate aerobic exercise.'
    ],
    rawText: `PATIENT: John Doe | AGE: 42 | GENDER: M | DATE: 2026-07-15
LIPID PANEL:
- Total Cholesterol: 182 mg/dL
- HDL: 54 mg/dL
- LDL: 104 mg/dL
- Triglycerides: 148 mg/dL
COMPREHENSIVE METABOLIC:
- Glucose (Fasting): 92 mg/dL
- HbA1c: 5.4%
- Creatinine: 0.9 mg/dL
- BUN: 14 mg/dL
- eGFR: 98 mL/min/1.73m2
IMP: Normal metabolic function with optimal lipid distribution.`
  },
  {
    id: 'rec_2',
    patientId: 'usr_pat_1',
    title: 'Chest Radiograph (X-Ray) - 2 Views',
    type: 'X-Ray',
    date: '2026-04-10',
    doctorName: 'Dr. Alan Vance',
    facilityName: 'Metropolitan Imaging Center',
    summary: 'Clear pulmonary parenchyma with no acute active infiltrates, pleural effusion, or cardiomegaly.',
    keyFindings: [
      'Lungs are clear bilaterally.',
      'Cardiac silhouette size is within normal limits.',
      'Costophrenic angles are sharp.',
      'No mediastinal widening or osseous abnormalities.'
    ],
    medicalTerms: [
      { term: 'Cardiomegaly', explanation: 'Enlargement of the heart, usually evaluated on chest imaging.' },
      { term: 'Infiltrate', explanation: 'An abnormal substance (like fluid, pus, or blood) accumulated in the lungs.' }
    ],
    riskFactors: ['None identified.'],
    followUpSuggestions: ['Routine monitoring as needed for seasonal respiratory symptoms.'],
    rawText: `CHEST RADIOGRAPH 2 VIEWS (PA & LATERAL)
DATE: 2026-04-10
FINDINGS: The lungs are clear without consolidation, focal infiltrate, or pneumothorax. Cardiomediastinal contour is normal. The pleural spaces are clear.
IMPRESSION: No acute cardiopulmonary disease.`
  }
];

const DEMO_NOTIFICATIONS: NotificationItem[] = [
  { id: 'notif_1', userId: 'usr_pat_1', type: 'Medicine', title: 'Lisinopril 10mg Reminder', message: 'Time to take your morning blood pressure medication.', time: '08:00 AM', read: false, completed: true },
  { id: 'notif_2', userId: 'usr_pat_1', type: 'Water', title: 'Hydration Goal', message: 'Drink 300ml of water to stay on track for your 2.5L daily target.', time: '11:00 AM', read: false, completed: false },
  { id: 'notif_3', userId: 'usr_pat_1', type: 'Appointment', title: 'Upcoming Cardiology Visit', message: 'Appointment with Dr. Sarah Jenkins on Aug 10 at 10:30 AM.', time: 'Yesterday', read: true },
  { id: 'notif_4', userId: 'usr_pat_1', type: 'Exercise', title: 'Daily Walk Reminder', message: 'Target 30 minutes of brisk walking today for heart health.', time: '05:00 PM', read: true, completed: false }
];

const DEMO_AI_INSIGHTS: AIInsight[] = [
  {
    id: 'ins_1',
    category: 'Cardiovascular',
    severity: 'low',
    title: 'Consistent Blood Pressure Control',
    description: 'Your 7-day average blood pressure is 122/81 mmHg, showing strong adherence to your treatment plan and low cardiovascular strain.',
    actionItem: 'Continue taking Lisinopril with breakfast and maintain low sodium intake (< 2,000 mg/day).',
    date: '2026-08-03'
  },
  {
    id: 'ins_2',
    category: 'Sleep',
    severity: 'medium',
    title: 'Sleep Variability Detected',
    description: 'Sleep duration dropped to 6.2 hours on July 31. Consistent 7.5-8 hour sleep reduces cortisol levels and supports vascular health.',
    actionItem: 'Set a regular bedtime of 10:30 PM tonight and limit screen exposure 30 minutes prior.',
    date: '2026-08-02'
  },
  {
    id: 'ins_3',
    category: 'Nutrition',
    severity: 'low',
    title: 'Hydration & Fiber Opportunity',
    description: 'Your blood panel showed near-optimal triglycerides (148 mg/dL). Increasing soluble oat/psyllium fiber can further improve lipid clearance.',
    actionItem: 'Add 1 serving of oats or flaxseed to breakfast meal.',
    date: '2026-08-01'
  }
];

// In-Memory Database Class
class DataStore {
  users: User[] = [...DEMO_USERS];
  patientProfiles: PatientProfile[] = [...DEMO_PATIENT_PROFILES];
  vitals: VitalReading[] = [...DEMO_VITALS];
  appointments: Appointment[] = [...DEMO_APPOINTMENTS];
  medicalRecords: MedicalRecord[] = [...DEMO_MEDICAL_RECORDS];
  notifications: NotificationItem[] = [...DEMO_NOTIFICATIONS];
  aiInsights: AIInsight[] = [...DEMO_AI_INSIGHTS];

  // Users
  getUserByEmail(email: string) {
    return this.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  }

  getUserById(id: string) {
    return this.users.find(u => u.id === id);
  }

  createUser(userData: Partial<User>): User {
    const newUser: User = {
      id: `usr_${Date.now()}`,
      name: userData.name || 'User',
      email: userData.email || '',
      role: userData.role || 'Patient',
      avatar: userData.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(userData.name || 'User')}`,
      phone: userData.phone || '',
      createdAt: new Date().toISOString(),
      specialization: userData.specialization,
      hospitalName: userData.hospitalName
    };
    this.users.push(newUser);

    if (newUser.role === 'Patient') {
      const newProfile: PatientProfile = {
        id: `pat_prof_${Date.now()}`,
        userId: newUser.id,
        name: newUser.name,
        age: 30,
        gender: 'Male',
        bloodGroup: 'A+',
        heightCm: 175,
        weightKg: 70,
        bmi: 22.8,
        allergies: [],
        diseases: [],
        medications: [],
        familyHistory: [],
        emergencyContacts: [],
        primaryDoctorName: 'Dr. Sarah Jenkins'
      };
      this.patientProfiles.push(newProfile);
    }
    return newUser;
  }

  // Patient Profile
  getPatientProfile(userId: string): PatientProfile | undefined {
    return this.patientProfiles.find(p => p.userId === userId || p.id === userId);
  }

  updatePatientProfile(userId: string, updates: Partial<PatientProfile>): PatientProfile {
    let profile = this.getPatientProfile(userId);
    if (!profile) {
      profile = {
        id: `pat_prof_${Date.now()}`,
        userId,
        name: updates.name || 'Patient',
        age: updates.age || 30,
        gender: updates.gender || 'Male',
        bloodGroup: updates.bloodGroup || 'O+',
        heightCm: updates.heightCm || 170,
        weightKg: updates.weightKg || 70,
        bmi: 24.2,
        allergies: updates.allergies || [],
        diseases: updates.diseases || [],
        medications: updates.medications || [],
        familyHistory: updates.familyHistory || [],
        emergencyContacts: updates.emergencyContacts || []
      };
      this.patientProfiles.push(profile);
    } else {
      Object.assign(profile, updates);
      if (updates.heightCm && updates.weightKg) {
        const heightM = updates.heightCm / 100;
        profile.bmi = Number((updates.weightKg / (heightM * heightM)).toFixed(1));
      }
    }
    return profile;
  }

  // Vitals
  getVitalsByPatient(userId: string): VitalReading[] {
    return this.vitals
      .filter(v => v.patientId === userId)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  addVitalReading(userId: string, reading: Omit<VitalReading, 'id' | 'patientId' | 'timestamp'>): VitalReading {
    const newReading: VitalReading = {
      id: `v_${Date.now()}`,
      patientId: userId,
      timestamp: new Date().toISOString(),
      ...reading
    };
    this.vitals.unshift(newReading);
    return newReading;
  }

  deleteVitalReading(id: string): boolean {
    const initialLen = this.vitals.length;
    this.vitals = this.vitals.filter(v => v.id !== id);
    return this.vitals.length < initialLen;
  }

  // Appointments
  getAppointments(userId: string, role: string): Appointment[] {
    if (role === 'Doctor') {
      return this.appointments.filter(a => a.doctorId === userId || a.doctorId === 'usr_doc_1');
    }
    if (role === 'Admin') {
      return this.appointments;
    }
    return this.appointments.filter(a => a.patientId === userId || a.patientId === 'usr_pat_1');
  }

  createAppointment(apt: Omit<Appointment, 'id' | 'status'>): Appointment {
    const newApt: Appointment = {
      id: `apt_${Date.now()}`,
      status: 'Upcoming',
      ...apt
    };
    this.appointments.unshift(newApt);
    
    // Add Notification
    this.notifications.unshift({
      id: `notif_${Date.now()}`,
      userId: apt.patientId,
      type: 'Appointment',
      title: 'Appointment Booked',
      message: `Your appointment with ${apt.doctorName} is scheduled for ${apt.date} at ${apt.time}.`,
      time: 'Just now',
      read: false
    });

    return newApt;
  }

  updateAppointment(id: string, updates: Partial<Appointment>): Appointment | undefined {
    const apt = this.appointments.find(a => a.id === id);
    if (apt) {
      Object.assign(apt, updates);
    }
    return apt;
  }

  updateAppointmentStatus(id: string, status: Appointment['status']): Appointment | undefined {
    const apt = this.appointments.find(a => a.id === id);
    if (apt) {
      apt.status = status;
    }
    return apt;
  }

  deleteAppointment(id: string): boolean {
    const initialLen = this.appointments.length;
    this.appointments = this.appointments.filter(a => a.id !== id);
    return this.appointments.length < initialLen;
  }

  // Medical Records
  getMedicalRecords(userId: string): MedicalRecord[] {
    return this.medicalRecords.filter(r => r.patientId === userId || r.patientId === 'usr_pat_1');
  }

  addMedicalRecord(record: Omit<MedicalRecord, 'id'>): MedicalRecord {
    const newRecord: MedicalRecord = {
      id: `rec_${Date.now()}`,
      ...record
    };
    this.medicalRecords.unshift(newRecord);
    return newRecord;
  }

  deleteMedicalRecord(id: string): boolean {
    const initialLen = this.medicalRecords.length;
    this.medicalRecords = this.medicalRecords.filter(r => r.id !== id);
    return this.medicalRecords.length < initialLen;
  }

  // Notifications
  getNotifications(userId: string): NotificationItem[] {
    return this.notifications.filter(n => n.userId === userId || n.userId === 'usr_pat_1');
  }

  addNotification(userId: string, item: Omit<NotificationItem, 'id' | 'userId'>): NotificationItem {
    const newNotif: NotificationItem = {
      id: `notif_${Date.now()}`,
      userId,
      read: false,
      completed: false,
      ...item
    };
    this.notifications.unshift(newNotif);
    return newNotif;
  }

  updateNotification(id: string, updates: Partial<NotificationItem>): NotificationItem | undefined {
    const notif = this.notifications.find(n => n.id === id);
    if (notif) {
      Object.assign(notif, updates);
    }
    return notif;
  }

  deleteNotification(id: string): boolean {
    const initialLen = this.notifications.length;
    this.notifications = this.notifications.filter(n => n.id !== id);
    return this.notifications.length < initialLen;
  }

  markNotificationRead(id: string): void {
    const notif = this.notifications.find(n => n.id === id);
    if (notif) notif.read = true;
  }

  toggleNotificationComplete(id: string): void {
    const notif = this.notifications.find(n => n.id === id);
    if (notif) notif.completed = !notif.completed;
  }

  // AI Insights
  getAIInsights(userId: string): AIInsight[] {
    return this.aiInsights;
  }

  // Admin Stats
  getAdminStats(): AdminStats {
    return {
      totalPatients: 1482,
      totalDoctors: 64,
      totalAppointments: 3290,
      todayAppointments: 48,
      monthlyRevenue: 184500,
      occupancyRate: 88.5,
      criticalAlertsCount: 3,
      revenueTrend: [
        { month: 'Mar', amount: 142000 },
        { month: 'Apr', amount: 156000 },
        { month: 'May', amount: 168000 },
        { month: 'Jun', amount: 174000 },
        { month: 'Jul', amount: 181000 },
        { month: 'Aug', amount: 184500 }
      ],
      departmentStats: [
        { name: 'Cardiology', patients: 420, doctors: 14 },
        { name: 'Pulmonology', patients: 310, doctors: 10 },
        { name: 'Neurology', patients: 280, doctors: 9 },
        { name: 'Endocrinology', patients: 250, doctors: 8 },
        { name: 'Pediatrics', patients: 222, doctors: 23 }
      ],
      appointmentStatusCounts: [
        { status: 'Completed', count: 2450 },
        { status: 'Upcoming', count: 620 },
        { status: 'Pending', count: 140 },
        { status: 'Cancelled', count: 80 }
      ]
    };
  }
}

export const db = new DataStore();
