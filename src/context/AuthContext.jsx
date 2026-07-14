import { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import toast from "react-hot-toast";
import { supabase, isSupabaseConfigured } from "../lib/supabase.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load the row from `profiles` that matches the signed-in user.
  const loadProfile = useCallback(async (userId) => {
    if (!userId || !isSupabaseConfigured) return null;
    const { data, error } = await supabase.from("profiles").select("*").eq("id", userId).single();
    if (error && error.code !== "PGRST116") {
      console.error("[auth] failed to load profile", error.message);
    }
    return data ?? null;
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }

    let active = true;

    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (!active) return;
      setSession(session);
      if (session?.user) {
        setProfile(await loadProfile(session.user.id));
      }
      setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (!active) return;
      setSession(session);
      if (session?.user) {
        setProfile(await loadProfile(session.user.id));
      } else {
        setProfile(null);
      }
    });

    return () => {
      active = false;
      listener?.subscription?.unsubscribe();
    };
  }, [loadProfile]);

  const signUp = useCallback(async ({ name, email, password }) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name },
        emailRedirectTo: `${window.location.origin}/`,
      },
    });
    if (error) throw error;

    // The `profiles` row is normally created automatically by a Postgres
    // trigger (see supabase/schema.sql: handle_new_user). We also upsert
    // here defensively in case the trigger isn't installed yet.
    if (data.user) {
      await supabase.from("profiles").upsert({
        id: data.user.id,
        full_name: name,
        email,
      });
    }

    return data;
  }, []);

  const login = useCallback(async ({ email, password, rememberMe = true }) => {
    // Supabase always persists the session to storage; "remember me" toggles
    // whether we use localStorage (persists across browser restarts) or
    // sessionStorage (cleared when the tab closes).
    supabase.auth.storageKey = "hue-auth-token";
    if (!rememberMe && typeof window !== "undefined") {
      // swap the underlying storage adapter for this login only
      supabase.auth.storage = window.sessionStorage;
    } else if (typeof window !== "undefined") {
      supabase.auth.storage = window.localStorage;
    }

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  }, []);

  const logout = useCallback(async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    setSession(null);
    setProfile(null);
  }, []);

  const sendPasswordReset = useCallback(async (email) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/#/reset-password`,
    });
    if (error) throw error;
  }, []);

  const updatePassword = useCallback(async (newPassword) => {
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) throw error;
  }, []);

  const resendVerification = useCallback(async (email) => {
    const { error } = await supabase.auth.resend({ type: "signup", email });
    if (error) throw error;
  }, []);

  const updateProfile = useCallback(
    async (updates) => {
      if (!session?.user) throw new Error("Not authenticated");
      const { data, error } = await supabase
        .from("profiles")
        .update(updates)
        .eq("id", session.user.id)
        .select()
        .single();
      if (error) throw error;
      setProfile(data);
      toast.success("Profile updated");
      return data;
    },
    [session]
  );

  const value = useMemo(
    () => ({
      session,
      user: session?.user ?? null,
      profile,
      isAuthenticated: Boolean(session?.user),
      emailVerified: Boolean(session?.user?.email_confirmed_at),
      loading,
      isSupabaseConfigured,
      signUp,
      login,
      logout,
      sendPasswordReset,
      updatePassword,
      resendVerification,
      updateProfile,
    }),
    [session, profile, loading, signUp, login, logout, sendPasswordReset, updatePassword, resendVerification, updateProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
