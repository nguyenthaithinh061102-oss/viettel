"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Session, User } from "@supabase/supabase-js";
import {
  createSupabaseBrowserClient,
  getSupabaseEnv,
} from "@/lib/supabase/client";

type AuthContextValue = {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signOut: () => Promise<void>;
  configError: string | null;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function readConfigError() {
  try {
    getSupabaseEnv();
    return null;
  } catch (error) {
    return error instanceof Error
      ? error.message
      : "Supabase configuration is missing.";
  }
}

function scheduleIdle(task: () => void) {
  if (typeof window === "undefined") return () => {};

  const ric = window.requestIdleCallback?.bind(window);
  if (ric) {
    const id = ric(task, { timeout: 1800 });
    return () => window.cancelIdleCallback?.(id);
  }

  const timer = window.setTimeout(task, 1);
  return () => window.clearTimeout(timer);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [configError] = useState(readConfigError);
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  // Start false so marketing chrome paints without waiting on Supabase.
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (configError) return;

    let mounted = true;
    let unsubscribe = () => {};

    const cancelIdle = scheduleIdle(() => {
      if (!mounted) return;
      setLoading(true);

      const supabase = createSupabaseBrowserClient();

      supabase.auth.getSession().then(({ data, error }) => {
        if (!mounted) return;

        if (error) {
          setSession(null);
          setUser(null);
        } else {
          setSession(data.session);
          setUser(data.session?.user ?? null);
        }

        setLoading(false);
      });

      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((_event, nextSession) => {
        if (!mounted) return;
        setSession(nextSession);
        setUser(nextSession?.user ?? null);
        setLoading(false);
      });

      unsubscribe = () => subscription.unsubscribe();
    });

    return () => {
      mounted = false;
      cancelIdle();
      unsubscribe();
    };
  }, [configError]);

  const signOut = useCallback(async () => {
    const supabase = createSupabaseBrowserClient();
    await supabase.auth.signOut();
    setSession(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      session,
      loading,
      signOut,
      configError,
    }),
    [user, session, loading, signOut, configError]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider.");
  }

  return context;
}
