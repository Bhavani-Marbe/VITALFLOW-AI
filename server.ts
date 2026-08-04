import express from 'express';
import cors from 'cors';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { db } from './server/db.js';
import { generateToken, authMiddleware, AuthRequest } from './server/auth.js';
import { chatWithHealthAssistant, analyzeMedicalReportAI } from './server/gemini.ts';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json({ limit: '10mb' }));

  // ==========================================
  // REST API ROUTES
  // ==========================================

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', service: 'VitalFlow AI Server', timestamp: new Date().toISOString() });
  });

  // Auth: Login
  app.post('/api/auth/login', (req, res) => {
    const { email, password, role } = req.body;
    let user = db.getUserByEmail(email);

    if (!user) {
      // Auto-provision demo account for quick inspection
      user = db.createUser({
        name: email.split('@')[0].replace('.', ' ').toUpperCase(),
        email,
        role: role || 'Patient'
      });
    }

    const token = generateToken(user);
    const profile = user.role === 'Patient' ? db.getPatientProfile(user.id) : null;

    res.json({
      token,
      user,
      profile
    });
  });

  // Auth: Signup
  app.post('/api/auth/signup', (req, res) => {
    const { name, email, password, role, specialization, hospitalName } = req.body;

    const existing = db.getUserByEmail(email);
    if (existing) {
      return res.status(400).json({ error: 'User with this email already exists' });
    }

    const user = db.createUser({
      name,
      email,
      role: role || 'Patient',
      specialization,
      hospitalName
    });

    const token = generateToken(user);
    const profile = user.role === 'Patient' ? db.getPatientProfile(user.id) : null;

    res.status(201).json({
      token,
      user,
      profile
    });
  });

  // Auth: Forgot Password
  app.post('/api/auth/forgot-password', (req, res) => {
    const { email } = req.body;
    const user = db.getUserByEmail(email);
    if (!user) {
      return res.status(404).json({ error: 'No user registered with this email address' });
    }
    res.json({ message: 'Password reset link sent to your registered email address.' });
  });

  // Auth: Me
  app.get('/api/auth/me', authMiddleware, (req: AuthRequest, res) => {
    if (!req.user) return res.status(401).json({ error: 'Not authenticated' });
    const profile = req.user.role === 'Patient' ? db.getPatientProfile(req.user.id) : null;
    res.json({ user: req.user, profile });
  });

  // Patient Profile: Get
  app.get('/api/patients/profile', authMiddleware, (req: AuthRequest, res) => {
    const userId = req.user?.id || 'usr_pat_1';
    const profile = db.getPatientProfile(userId) || db.getPatientProfile('usr_pat_1');
    res.json(profile);
  });

  // Patient Profile: Update
  app.put('/api/patients/profile', authMiddleware, (req: AuthRequest, res) => {
    const userId = req.user?.id || 'usr_pat_1';
    const updated = db.updatePatientProfile(userId, req.body);
    res.json(updated);
  });

  // Vitals: Get History
  app.get('/api/vitals', authMiddleware, (req: AuthRequest, res) => {
    const userId = req.user?.id || 'usr_pat_1';
    const vitals = db.getVitalsByPatient(userId);
    res.json(vitals);
  });

  // Vitals: Add Reading
  app.post('/api/vitals', authMiddleware, (req: AuthRequest, res) => {
    const userId = req.user?.id || 'usr_pat_1';
    const newVital = db.addVitalReading(userId, req.body);
    res.status(201).json(newVital);
  });

  // Vitals: Delete
  app.delete('/api/vitals/:id', authMiddleware, (req: AuthRequest, res) => {
    const { id } = req.params;
    const success = db.deleteVitalReading(id);
    res.json({ success });
  });

  // Appointments: Get List
  app.get('/api/appointments', authMiddleware, (req: AuthRequest, res) => {
    const userId = req.user?.id || 'usr_pat_1';
    const role = req.user?.role || 'Patient';
    const appointments = db.getAppointments(userId, role);
    res.json(appointments);
  });

  // Appointments: Book
  app.post('/api/appointments', authMiddleware, (req: AuthRequest, res) => {
    const userId = req.user?.id || 'usr_pat_1';
    const userName = req.user?.name || 'John Doe';
    const appointmentData = {
      patientId: userId,
      patientName: userName,
      ...req.body
    };
    const newApt = db.createAppointment(appointmentData);
    res.status(201).json(newApt);
  });

  // Appointments: Update
  app.put('/api/appointments/:id', authMiddleware, (req: AuthRequest, res) => {
    const { id } = req.params;
    const updated = db.updateAppointment(id, req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Appointment not found' });
    }
    res.json(updated);
  });

  // Appointments: Update Status (Cancel, Complete, etc.)
  app.patch('/api/appointments/:id/status', authMiddleware, (req: AuthRequest, res) => {
    const { id } = req.params;
    const { status } = req.body;
    const updated = db.updateAppointmentStatus(id, status);
    if (!updated) {
      return res.status(404).json({ error: 'Appointment not found' });
    }
    res.json(updated);
  });

  // Appointments: Delete
  app.delete('/api/appointments/:id', authMiddleware, (req: AuthRequest, res) => {
    const { id } = req.params;
    const success = db.deleteAppointment(id);
    res.json({ success });
  });

  // Medical Records: Get
  app.get('/api/records', authMiddleware, (req: AuthRequest, res) => {
    const userId = req.user?.id || 'usr_pat_1';
    const records = db.getMedicalRecords(userId);
    res.json(records);
  });

  // Medical Records: Create
  app.post('/api/records', authMiddleware, (req: AuthRequest, res) => {
    const userId = req.user?.id || 'usr_pat_1';
    const record = db.addMedicalRecord({
      patientId: userId,
      ...req.body
    });
    res.status(201).json(record);
  });

  // Medical Records: Delete
  app.delete('/api/records/:id', authMiddleware, (req: AuthRequest, res) => {
    const { id } = req.params;
    const success = db.deleteMedicalRecord(id);
    res.json({ success });
  });

  // Notifications: Get
  app.get('/api/notifications', authMiddleware, (req: AuthRequest, res) => {
    const userId = req.user?.id || 'usr_pat_1';
    const notifications = db.getNotifications(userId);
    res.json(notifications);
  });

  // Notifications: Create / Add Reminder
  app.post('/api/notifications', authMiddleware, (req: AuthRequest, res) => {
    const userId = req.user?.id || 'usr_pat_1';
    const notif = db.addNotification(userId, req.body);
    res.status(201).json(notif);
  });

  // Notifications: Update
  app.put('/api/notifications/:id', authMiddleware, (req: AuthRequest, res) => {
    const { id } = req.params;
    const updated = db.updateNotification(id, req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Notification not found' });
    }
    res.json(updated);
  });

  // Notifications: Delete
  app.delete('/api/notifications/:id', authMiddleware, (req: AuthRequest, res) => {
    const { id } = req.params;
    const success = db.deleteNotification(id);
    res.json({ success });
  });

  // Notifications: Toggle Complete
  app.patch('/api/notifications/:id/complete', authMiddleware, (req: AuthRequest, res) => {
    const { id } = req.params;
    db.toggleNotificationComplete(id);
    res.json({ success: true });
  });

  // Notifications: Mark Read
  app.patch('/api/notifications/:id/read', authMiddleware, (req: AuthRequest, res) => {
    const { id } = req.params;
    db.markNotificationRead(id);
    res.json({ success: true });
  });

  // AI Insights: Get
  app.get('/api/ai/insights', authMiddleware, (req: AuthRequest, res) => {
    const userId = req.user?.id || 'usr_pat_1';
    const insights = db.getAIInsights(userId);
    res.json(insights);
  });

  // AI Chat Assistant
  app.post('/api/ai/chat', authMiddleware, async (req: AuthRequest, res) => {
    const { message, history } = req.body;
    const profile = db.getPatientProfile(req.user?.id || 'usr_pat_1');
    const patientContext = profile
      ? `Age: ${profile.age}, Gender: ${profile.gender}, Known Diseases: ${profile.diseases.join(', ')}, Active Medications: ${profile.medications.map(m => m.name).join(', ')}`
      : undefined;

    const replyText = await chatWithHealthAssistant(message, history || [], patientContext);
    res.json({ reply: replyText });
  });

  // AI Report Analyzer
  app.post('/api/ai/analyze-report', authMiddleware, async (req: AuthRequest, res) => {
    const { rawText, reportType } = req.body;
    if (!rawText || rawText.trim().length === 0) {
      return res.status(400).json({ error: 'Report text content is required' });
    }

    const analysis = await analyzeMedicalReportAI(rawText, reportType);
    res.json(analysis);
  });

  // Admin Stats
  app.get('/api/admin/stats', authMiddleware, (req: AuthRequest, res) => {
    const stats = db.getAdminStats();
    res.json(stats);
  });

  // ==========================================
  // VITE SERVING & PRODUCTION FALLBACK
  // ==========================================

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`VitalFlow AI Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
