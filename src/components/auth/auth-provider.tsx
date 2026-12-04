"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Session, User } from "@supabase/supabase-js";
import { ensureOwnProfile, touchLastSignIn } from "@/lib/profiles";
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
      : "Website chưa kết nối được dữ liệu. Hãy báo người phụ trách website.";
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [configError] = useState(readConfigError);
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(() => configError === null);
  const stampedUserId = useRef<string | null>(null);

  useEffect(() => {
    if (configError) {
      return;
    }

    let mounted = true;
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

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [configError]);

  useEffect(() => {
    if (!user || stampedUserId.current === user.id) return;
    stampedUserId.current = user.id;
    void ensureOwnProfile(user).then(() => touchLastSignIn(user.id));
  }, [user]);

  const signOut = useCallback(async () => {
    stampedUserId.current = null;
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
