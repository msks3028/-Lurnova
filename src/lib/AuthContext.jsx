import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { api } from "@/api/apiClient";

const AuthContext = createContext(null);
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

async function getSession() {
  const response = await fetch(`${API_BASE}/api/auth/me`, { credentials: "include" });
  if (response.status === 401) return null;
  if (!response.ok) throw new Error("تعذر التحقق من جلسة تسجيل الدخول.");
  const data = await response.json();
  return data?.authenticated ? data.user : null;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);
  const [authError, setAuthError] = useState(null);

  const checkUserAuth = useCallback(async () => {
    try {
      const next = await getSession();
      setUser(next);
      if (next) {
        localStorage.setItem("education_platform_session_v1", JSON.stringify({ id: next.id }));
        localStorage.setItem("user", JSON.stringify(next));
      } else {
        localStorage.removeItem("education_platform_session_v1");
        localStorage.removeItem("user");
      }
      return next;
    } catch (error) {
      setAuthError(error?.message || "تعذر التحقق من تسجيل الدخول.");
      return null;
    }
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      const next = await checkUserAuth();
      if (active) setIsLoadingAuth(false);
    })();
    return () => { active = false; };
  }, [checkUserAuth]);

  const logout = useCallback(async (redirect = true) => {
    try {
      await fetch(`${API_BASE}/api/auth/logout`, { method: "POST", credentials: "include" });
    } finally {
      setUser(null);
      localStorage.removeItem("education_platform_session_v1");
      localStorage.removeItem("user");
      if (redirect) window.location.replace("/login");
    }
  }, []);

  const navigateToLogin = useCallback((returnTo = "/") => {
    const suffix = returnTo !== "/" ? `?returnTo=${encodeURIComponent(returnTo)}` : "";
    window.location.replace(`/login${suffix}`);
  }, []);

  const value = useMemo(() => ({
    user,
    firebaseUser: null,
    isAuthenticated: Boolean(user),
    isLoadingAuth,
    isLoadingPublicSettings: false,
    authError,
    authChecked: !isLoadingAuth,
    appPublicSettings: { standalone: true },
    logout,
    navigateToLogin,
    checkUserAuth,
    checkAppState: async () => {},
  }), [user, isLoadingAuth, authError, logout, navigateToLogin, checkUserAuth]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
