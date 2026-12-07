const REMEMBER_LOGIN_KEY = "viettel-remember-login";

export type RememberLoginPreference = boolean | null;

function canUseStorage() {
  return typeof window !== "undefined";
}

/** `true` remembered, `false` opted out, `null` not chosen yet. */
export function readRememberLogin(): RememberLoginPreference {
  if (!canUseStorage()) return null;

  try {
    const value = window.localStorage.getItem(REMEMBER_LOGIN_KEY);
    if (value === "1") return true;
    if (value === "0") return false;
    return null;
  } catch {
    return null;
  }
}

export function writeRememberLogin(remember: RememberLoginPreference) {
  if (!canUseStorage()) return;

  try {
    if (remember === null) {
      window.localStorage.removeItem(REMEMBER_LOGIN_KEY);
      return;
    }

    window.localStorage.setItem(REMEMBER_LOGIN_KEY, remember ? "1" : "0");
  } catch {
    // Private mode or blocked storage: this visit can still sign in.
  }
}

/**
 * Existing sessions stay signed in until the user explicitly turns remember off.
 * A missing preference must not shorten cookies that were already stored.
 */
export function shouldPersistLogin() {
  return readRememberLogin() !== false;
}

type CookieLifetimeOptions = {
  maxAge?: number;
  expires?: Date;
};

/** Session cookies (no lifetime) are dropped when the browser closes. */
export function cookieOptionsForRemember<T extends CookieLifetimeOptions>(
  options: T,
  remember: boolean
): T {
  if (remember || options.maxAge === 0) {
    return options;
  }

  const sessionOptions = { ...options };
  delete sessionOptions.maxAge;
  delete sessionOptions.expires;
  return sessionOptions;
}
