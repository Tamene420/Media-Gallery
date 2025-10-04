import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

type LocalUser = {
  id: string;
  email: string;
};

type StoredUser = LocalUser & { password: string };

type AuthContextValue = {
  user: LocalUser | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: { message: string; code?: string } | null }>;
  signUp: (email: string, password: string) => Promise<{ error: { message: string; code?: string } | null }>;
  signOut: () => Promise<{ error: { message: string; code?: string } | null }>;
};

const USERS_KEY = 'app_users';
const CURRENT_USER_KEY = 'current_user';

function readUsers(): Record<string, StoredUser> {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function writeUsers(users: Record<string, StoredUser>) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function readCurrentUser(): LocalUser | null {
  try {
    const raw = localStorage.getItem(CURRENT_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeCurrentUser(user: LocalUser | null) {
  if (user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(CURRENT_USER_KEY);
  }
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<LocalUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const current = readCurrentUser();
    setUser(current);
    setLoading(false);

    const onStorage = (e: StorageEvent) => {
      if (e.key === CURRENT_USER_KEY) {
        setUser(readCurrentUser());
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const signIn: AuthContextValue['signIn'] = async (email, password) => {
    const users = readUsers();
    const key = email.toLowerCase();
    const existing = users[key];
    if (!existing) {
      return { error: { message: 'Please sign up first', code: 'no_user' } };
    }
    if (existing.password !== password) {
      return { error: { message: 'Invalid email or password', code: 'invalid_credentials' } };
    }
    const current: LocalUser = { id: existing.id, email: existing.email };
    writeCurrentUser(current);
    setUser(current);
    return { error: null };
  };

  const signUp: AuthContextValue['signUp'] = async (email, password) => {
    const users = readUsers();
    const key = email.toLowerCase();
    if (users[key]) {
      return { error: { message: 'This email is already registered', code: 'email_exists' } };
    }
    const newUser: StoredUser = {
      id: `user_${Date.now()}`,
      email,
      password,
    };
    users[key] = newUser;
    writeUsers(users);
    const current: LocalUser = { id: newUser.id, email: newUser.email };
    writeCurrentUser(current);
    setUser(current);
    return { error: null };
  };

  const signOut: AuthContextValue['signOut'] = async () => {
    writeCurrentUser(null);
    setUser(null);
    return { error: null };
  };

  const value = useMemo<AuthContextValue>(() => ({ user, loading, signIn, signUp, signOut }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuthContext() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
