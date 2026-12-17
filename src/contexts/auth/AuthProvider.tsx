import { useEffect, useState, type ReactNode } from "react";
import type { User } from "@supabase/supabase-js";
import { queryClient } from "../../lib/queryClient";
import { AuthContext } from "./AuthContext";

async function signOut() {
  const { supabase } = await import("../../api/supabaseClient");
  const { error } = await supabase.auth.signOut({ scope: "local" });
  if (error) throw error;
}

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [recovery, setRecovery] = useState(false);

  useEffect(() => {
    let active = true;
    let unsubscribe: (() => void) | undefined;
    import("../../api/supabaseClient").then(({ supabase }) => {
      if (!active) return;
      const { data } = supabase.auth.onAuthStateChange((event, session) => {
        if (!active) return;
        queryClient.removeQueries({
          queryKey: ["travel"],
          predicate: (query) => query.queryKey[1] !== session?.user.id,
        });
        setUser(session?.user ?? null);
        if (event === "PASSWORD_RECOVERY") setRecovery(true);
        if (event === "SIGNED_OUT" || event === "USER_UPDATED") setRecovery(false);
        setLoading(false);
      });
      unsubscribe = () => data.subscription.unsubscribe();
    }).catch(() => {
      if (active) setLoading(false);
    });
    return () => {
      active = false;
      unsubscribe?.();
    };
  }, []);

  return <AuthContext.Provider value={{ user, loading, recovery, signOut }}>{children}</AuthContext.Provider>;
}
