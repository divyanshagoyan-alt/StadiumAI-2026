'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { AppUser, UserRole } from '@/types';

// ── Demo user accounts ────────────────────────────────────────────────────────
const DEMO_USERS: Record<string, AppUser> = {
  fan: {
    uid: 'demo-fan-001',
    email: 'alex.johnson@fan.stadiumai.com',
    displayName: 'Alex Johnson',
    photoURL: null,
    role: 'fan',
    preferredLanguage: 'en',
    createdAt: new Date('2026-01-15'),
  },
  organizer: {
    uid: 'demo-org-001',
    email: 'maria.santos@stadiumai.com',
    displayName: 'Maria Santos',
    photoURL: null,
    role: 'organizer',
    preferredLanguage: 'en',
    createdAt: new Date('2026-01-01'),
  },
  security: {
    uid: 'demo-sec-001',
    email: 'james.carter@security.stadiumai.com',
    displayName: 'James Carter',
    photoURL: null,
    role: 'security',
    preferredLanguage: 'en',
    createdAt: new Date('2026-01-01'),
  },
  volunteer: {
    uid: 'demo-vol-001',
    email: 'sarah.johnson@volunteer.stadiumai.com',
    displayName: 'Sarah Johnson',
    photoURL: null,
    role: 'volunteer',
    preferredLanguage: 'en',
    createdAt: new Date('2026-02-01'),
  },
};

// ── Context types ─────────────────────────────────────────────────────────────
interface AuthContextValue {
  user: AppUser | null;
  isLoading: boolean;
  isDemo: boolean;
  signInWithRole: (role: UserRole) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  isLoading: true,
  isDemo: true,
  signInWithRole: async () => {},
  signOut: async () => {},
});

// ── Provider ──────────────────────────────────────────────────────────────────
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const isDemo = process.env.NEXT_PUBLIC_DEMO_MODE === 'true';

  useEffect(() => {
    if (isDemo) {
      // Auto-login as fan in demo mode
      const stored = localStorage.getItem('stadiumai_demo_role') as UserRole | null;
      if (stored && DEMO_USERS[stored]) {
        setUser(DEMO_USERS[stored]);
      }
      setIsLoading(false);
      return;
    }

    // Live Firebase auth subscription would go here
    setIsLoading(false);
  }, [isDemo]);

  const signInWithRole = useCallback(async (role: UserRole) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 600)); // simulate network
    const demoUser = DEMO_USERS[role] ?? DEMO_USERS.fan;
    setUser(demoUser);
    localStorage.setItem('stadiumai_demo_role', role);
    setIsLoading(false);
  }, []);

  const signOut = useCallback(async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 300));
    setUser(null);
    localStorage.removeItem('stadiumai_demo_role');
    setIsLoading(false);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading, isDemo, signInWithRole, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

// ── Hook ──────────────────────────────────────────────────────────────────────
export function useAuth() {
  return useContext(AuthContext);
}
