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
import { getSupabaseEnv } from "@/lib/supabase/env";

type AuthContextValue = {
  user: User | null;
  session: Session | null;
  loading: boolean;
  /** True after the first getSession attempt finishes (or config is missing). */
  resolved: boolean;
  signOut: () => Promise<void>;
  configError: string | null;
  /** Start Supabase auth (on demand). Safe to call repeatedly. */
  ensureAuth: () => void;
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

export function AuthProvider({ children }: { children: ReactNode }) {
  const [configError] = useState(readConfigError);
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(false);
  const [booted, setBooted] = useState(false);
  const [resolved, setResolved] = useState(() => Boolean(readConfigError()));

  const ensureAuth = useCallback(() => {
    setBooted(true);
  }, []);

  // Late fallback so returning logged-in users still resolve without clicking.
  useEffect(() => {
    if (configError || booted) return;
    const timer = window.setTimeout(() => setBooted(true), 6000);
    return () => window.clearTimeout(timer);
  }, [configError, booted]);

  useEffect(() => {
    if (configError || !booted) return;

    let mounted = true;
    let unsubscribe: (() => void) | undefined;
    setLoading(true);
    setResolved(false);

    void import("@/lib/supabase/client").then(
      ({ createSupabaseBrowserClient }) => {
        if (!mounted) return;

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
          setResolved(true);
        });

        const {
          data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, nextSession) => {
          if (!mounted) return;
          setSession(nextSession);
          setUser(nextSession?.user ?? null);
          setLoading(false);
          setResolved(true);
        });

        unsubscribe = () => subscription.unsubscribe();
      }
    );

    return () => {
      mounted = false;
      unsubscribe?.();
    };
  }, [configError, booted]);

  const signOut = useCallback(async () => {
    setBooted(true);
    const { createSupabaseBrowserClient } = await import(
      "@/lib/supabase/client"
    );
    const supabase = createSupabaseBrowserClient();
    await supabase.auth.signOut();
    setSession(null);
    setUser(null);
    setResolved(true);
    setLoading(false);
  }, []);

  const value = useMemo(
    () => ({
      user,
      session,
      loading,
      resolved,
      signOut,
      configError,
      ensureAuth,
    }),
    [user, session, loading, resolved, signOut, configError, ensureAuth]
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
