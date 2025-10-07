import React, { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";

interface User { id: string; 
  name: string; 
  email: string; 
  role: "user" | "author"; 
}

interface AuthContextType {
  user: User | null;
  signup: (name: string, email: string, password: string, role: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  checkSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const signup = async (name: string, email: string, password: string, role: string) => {
    const res = await fetch("http://localhost/myapp/signup.php", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, role }),
    });
    const data = await res.json();
    if (data.success && data.user) setUser(data.user);
    else throw new Error(data.error || "Signup failed");
  };

  const login = async (email: string, password: string) => {
    const res = await fetch("http://localhost/myapp/login.php", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (data.success && data.user) setUser(data.user);
    else throw new Error(data.error || "Login failed");
  };

  const logout = async () => {
    await fetch("http://localhost/myapp/logout.php", {
      method: "POST",
      credentials: "include",
    });
    setUser(null);
  };

  const checkSession = async () => {
    const res = await fetch("http://localhost/myapp/check_session.php", {
      credentials: "include",
    });
    const data = await res.json();
    if (data.loggedIn && data.user) setUser(data.user);
    else setUser(null);
  };

  useEffect(() => {
    checkSession();
  }, []);

  return (
    <AuthContext.Provider value={{ user, signup, login, logout, checkSession }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
