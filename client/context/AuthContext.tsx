import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";

export type User = {
  name: string;
  email?: string;
  phone?: string;
};

type AuthContextValue = {
  user: User | null;
  login: (email: string | null, phone: string | null, password: string) => Promise<void>;
  register: (name: string, email: string, phone: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("auth.user");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  useEffect(() => {
    if (user) localStorage.setItem("auth.user", JSON.stringify(user));
    else localStorage.removeItem("auth.user");
  }, [user]);

  const login: AuthContextValue["login"] = async (email, phone) => {
    await new Promise((r) => setTimeout(r, 300));
    const name = (email || phone || "client").split("@")[0] || "Client";
    setUser({ name, email: email || undefined, phone: phone || undefined });
  };

  const register: AuthContextValue["register"] = async (name, email, phone) => {
    await new Promise((r) => setTimeout(r, 300));
    setUser({ name, email, phone });
  };

  const logout = () => setUser(null);

  const value = useMemo(() => ({ user, login, register, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
