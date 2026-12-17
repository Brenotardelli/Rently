import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_API_KEY;

const storageKey = `sb-${new URL(supabaseUrl).hostname.split(".")[0]}-auth-token`;

function sessionStorageForAuth() {
  try {
    return window.sessionStorage;
  } catch {
    return undefined;
  }
}

const storage = sessionStorageForAuth();
// Auth broadcasts session changes by storage key. Different tabs can have different users.
const channelKey = `${storageKey}-${crypto.getRandomValues(new Uint32Array(4)).join("-")}`;
const sessionKey = (key: string) => key.replace(channelKey, storageKey);
try {
  // Retire only this project's previous persistent auth keys.
  for (const suffix of ["", "-code-verifier", "-user"]) {
    localStorage.removeItem(storageKey + suffix);
  }
} catch {
  // Browser storage may be disabled.
}

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    storageKey: channelKey,
    persistSession: Boolean(storage),
    storage: storage && {
      getItem: (key) => storage.getItem(sessionKey(key)),
      setItem: (key, value) => storage.setItem(sessionKey(key), value),
      removeItem: (key) => storage.removeItem(sessionKey(key)),
    },
  },
});
