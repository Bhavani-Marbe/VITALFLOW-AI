import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, PatientProfile, UserRole } from '../types/index.js';
import { api } from '../services/api.js';

interface AuthContextType {
  user: User | null;
  profile: PatientProfile | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, role?: UserRole) => Promise<void>;
  signup: (userData: any) => Promise<void>;
  logout: () => void;
  switchRole: (role: UserRole) => Promise<void>;
  updateProfileState: (updatedProfile: PatientProfile) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<PatientProfile | null>(null);
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('vitalflow_token'));
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    async function loadUser() {
      if (!token) {
        // Auto-login default demo patient for instant exploration if no token
        await login('patient@vitalflow.ai', 'Patient');
        setIsLoading(false);
        return;
      }
      try {
        const res = await api.getMe();
        setUser(res.user);
        setProfile(res.profile);
      } catch (err) {
        console.warn('Failed to restore session, re-authenticating default demo user', err);
        localStorage.removeItem('vitalflow_token');
        setToken(null);
        await login('patient@vitalflow.ai', 'Patient');
      } finally {
        setIsLoading(false);
      }
    }
    loadUser();
  }, []);

  const login = async (email: string, role?: UserRole) => {
    setIsLoading(true);
    try {
      const res = await api.login({ email, role });
      localStorage.setItem('vitalflow_token', res.token);
      setToken(res.token);
      setUser(res.user);
      setProfile(res.profile);
    } catch (err) {
      console.error('Login error:', err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (userData: any) => {
    setIsLoading(true);
    try {
      const res = await api.signup(userData);
      localStorage.setItem('vitalflow_token', res.token);
      setToken(res.token);
      setUser(res.user);
      setProfile(res.profile);
    } catch (err) {
      console.error('Signup error:', err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('vitalflow_token');
    setToken(null);
    setUser(null);
    setProfile(null);
  };

  const switchRole = async (targetRole: UserRole) => {
    const roleEmailMap: Record<UserRole, string> = {
      Patient: 'patient@vitalflow.ai',
      Doctor: 'doctor@vitalflow.ai',
      Admin: 'admin@vitalflow.ai',
    };
    await login(roleEmailMap[targetRole], targetRole);
  };

  const updateProfileState = (updatedProfile: PatientProfile) => {
    setProfile(updatedProfile);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        token,
        isLoading,
        login,
        signup,
        logout,
        switchRole,
        updateProfileState,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
