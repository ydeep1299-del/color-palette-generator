// Persistence layer for saved palettes.
// Signed-out users (or when Supabase isn't configured) fall back to
// localStorage. Signed-in users read/write the `palettes` table in Supabase,
// scoped to their own user_id via row-level security.
import { supabase, isSupabaseConfigured } from "../lib/supabase.js";

const STORAGE_KEY = "hue.savedPalettes";

function readAll() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeAll(palettes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(palettes));
}

function useCloud(userId) {
  return Boolean(userId) && isSupabaseConfigured;
}

export async function getPalettes(userId) {
  if (useCloud(userId)) {
    const { data, error } = await supabase
      .from("palettes")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });
    if (error) throw error;
    return data.map((row) => ({ id: row.id, name: row.name, colors: row.colors, createdAt: row.created_at }));
  }
  return readAll().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export async function savePalette({ name, colors }, userId) {
  if (useCloud(userId)) {
    const { data, error } = await supabase
      .from("palettes")
      .insert({ user_id: userId, name: name?.trim() || "Untitled palette", colors })
      .select()
      .single();
    if (error) throw error;
    return { id: data.id, name: data.name, colors: data.colors, createdAt: data.created_at };
  }

  const palettes = readAll();
  const entry = {
    id: crypto.randomUUID(),
    name: name?.trim() || "Untitled palette",
    colors,
    createdAt: new Date().toISOString(),
  };
  palettes.push(entry);
  writeAll(palettes);
  return entry;
}

export async function renamePalette(id, name, userId) {
  if (useCloud(userId)) {
    const { error } = await supabase.from("palettes").update({ name }).eq("id", id).eq("user_id", userId);
    if (error) throw error;
    return;
  }
  const palettes = readAll().map((p) => (p.id === id ? { ...p, name } : p));
  writeAll(palettes);
}

export async function deletePalette(id, userId) {
  if (useCloud(userId)) {
    const { error } = await supabase.from("palettes").delete().eq("id", id).eq("user_id", userId);
    if (error) throw error;
    return;
  }
  writeAll(readAll().filter((p) => p.id !== id));
}
