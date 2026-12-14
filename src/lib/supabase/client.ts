import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { parse, serialize, type SerializeOptions } from "cookie";
import {
  cookieOptionsForRemember,
  shouldPersistLogin,
} from "@/lib/auth/remember-login";
import { getSupabaseEnv } from "@/lib/supabase/env";

export { getSupabaseEnv };

let client: SupabaseClient | null = null;

export function createSupabaseBrowserClient() {
  if (client) {
    return client;
  }

  const { url, publishableKey } = getSupabaseEnv();

  // detectSessionInUrl: false - callback page handles exchange manually
  // to avoid double-consuming the PKCE code verifier.
  client = createBrowserClient(url, publishableKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: false,
      flowType: "pkce",
    },
    cookies: {
      getAll() {
        if (typeof document === "undefined") return [];

        const parsed = parse(document.cookie);
        return Object.keys(parsed).map((name) => ({
          name,
          value: parsed[name] ?? "",
        }));
      },
      setAll(cookiesToSet) {
        if (typeof document === "undefined") return;

        const remember = shouldPersistLogin();
        cookiesToSet.forEach(({ name, value, options }) => {
          document.cookie = serialize(
            name,
            value,
            cookieOptionsForRemember(options, remember) as SerializeOptions
          );
        });
      },
    },
  });

  return client;
}

export function getSiteUrl() {
  if (typeof window !== "undefined") {
    return window.location.origin;
  }

  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
}
