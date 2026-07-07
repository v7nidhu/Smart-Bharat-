import React, { createContext, useContext, useState, useEffect } from 'react';

export interface UserProfile {
  name: string;
  email: string;
  photoURL: string;
  isLoggedIn: boolean;
  isGoogle?: boolean;
}

interface AuthContextType {
  user: UserProfile | null;
  loginWithGoogle: () => void;
  loginWithEmail: (name: string, email: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('smart_bharat_user');
    return saved ? JSON.parse(saved) : null;
  });

  const loginWithGoogle = () => {
    const profile: UserProfile = {
      name: 'Nidhi Verma',
      email: 'nidhiverma777777@gmail.com',
      photoURL: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      isLoggedIn: true,
      isGoogle: true,
    };
    setUser(profile);
    localStorage.setItem('smart_bharat_user', JSON.stringify(profile));
  };

  const loginWithEmail = (name: string, email: string) => {
    const profile: UserProfile = {
      name: name || email.split('@')[0],
      email: email,
      photoURL: '',
      isLoggedIn: true,
      isGoogle: false,
    };
    setUser(profile);
    localStorage.setItem('smart_bharat_user', JSON.stringify(profile));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('smart_bharat_user');
  };

  return (
    <AuthContext.Provider value={{ user, loginWithGoogle, loginWithEmail, logout }}>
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
