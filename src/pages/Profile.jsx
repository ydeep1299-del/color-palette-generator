import { useState } from "react";
import { motion } from "framer-motion";
import { FiEdit2, FiSave, FiX, FiMail, FiCalendar, FiHeart } from "react-icons/fi";
import { useAuth } from "../context/AuthContext.jsx";
import { usePalette } from "../context/PaletteContext.jsx";

function initials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("") || "?";
}

export default function Profile() {
  const { user, profile, updateProfile } = useAuth();
  const { saved } = usePalette();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profile?.full_name || "");
  const [saving, setSaving] = useState(false);

  const joined = user?.created_at
    ? new Date(user.created_at).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })
    : "—";

  async function handleSave() {
    setSaving(true);
    try {
      await updateProfile({ full_name: name });
      setEditing(false);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="glass rounded-2xl p-8 text-center"
      >
        <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-violet to-teal text-2xl font-semibold text-white shadow-lg">
          {initials(profile?.full_name || user?.email)}
        </div>

        {editing ? (
          <div className="mt-4 flex items-center justify-center gap-2">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="rounded-xl border border-current/15 bg-transparent px-4 py-2 text-center text-lg font-semibold outline-none focus:border-violet"
            />
          </div>
        ) : (
          <h1 className="mt-4 font-display text-2xl font-semibold">{profile?.full_name || "Unnamed"}</h1>
        )}

        <p className="mt-1 flex items-center justify-center gap-1.5 text-sm opacity-60">
          <FiMail size={14} /> {user?.email}
        </p>

        <div className="mt-6 flex justify-center gap-3">
          {editing ? (
            <>
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet to-teal px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
              >
                <FiSave size={14} /> Save
              </button>
              <button
                onClick={() => {
                  setEditing(false);
                  setName(profile?.full_name || "");
                }}
                className="flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium hover:bg-ink/5 dark:hover:bg-paper/5"
              >
                <FiX size={14} /> Cancel
              </button>
            </>
          ) : (
            <button
              onClick={() => setEditing(true)}
              className="flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium hover:bg-ink/5 dark:hover:bg-paper/5"
            >
              <FiEdit2 size={14} /> Edit profile
            </button>
          )}
        </div>
      </motion.div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="glass flex items-center gap-4 rounded-2xl p-5">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-violet/10 text-violet">
            <FiCalendar />
          </div>
          <div>
            <p className="text-sm opacity-60">Date joined</p>
            <p className="font-display font-semibold">{joined}</p>
          </div>
        </div>
        <div className="glass flex items-center gap-4 rounded-2xl p-5">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-teal/10 text-teal">
            <FiHeart />
          </div>
          <div>
            <p className="text-sm opacity-60">Saved palettes</p>
            <p className="font-display font-semibold">{saved.length}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
