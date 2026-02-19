import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import axios from "axios";
import { User, AuthContextType } from "../types/weather";

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  loginWithGoogle: () => {},
  handleCallback: () => {},
  logout: () => {},
  getToken: () => null,
});

const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:3001";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchUser = useCallback(async (token: string) => {
    try {
      const res = await axios.get<User>(`${API_BASE}/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUser(res.data);
    } catch {
      localStorage.removeItem("weather_token");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("weather_token");
    if (token) {
      fetchUser(token);
    } else {
      setLoading(false);
    }
  }, [fetchUser]);

  const loginWithGoogle = (): void => {
    window.location.href = `${API_BASE}/auth/google`;
  };

  const handleCallback = (token: string): void => {
    localStorage.setItem("weather_token", token);
    fetchUser(token);
  };

  const logout = (): void => {
    localStorage.removeItem("weather_token");
    setUser(null);
  };

  const getToken = (): string | null => localStorage.getItem("weather_token");

  const value: AuthContextType = {
    user,
    loading,
    loginWithGoogle,
    handleCallback,
    logout,
    getToken,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = (): AuthContextType => useContext(AuthContext);
