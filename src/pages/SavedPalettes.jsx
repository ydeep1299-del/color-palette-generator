import { useMemo, useState } from "react";
import { FiSearch } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { usePalette } from "../context/PaletteContext.jsx";
import PaletteCard from "../components/palette/PaletteCard.jsx";
import Skeleton from "../components/ui/Skeleton.jsx";

export default function SavedPalettes() {
  const { saved, loadingSaved, renamePalette, removePalette } = usePalette();
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("newest");

  const filtered = useMemo(() => {
    let list = saved.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));
    if (sort === "alphabetical") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "newest") list = [...list].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return list;
  }, [saved, query, sort]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold">Saved Palettes</h1>
        <p className="mt-1 text-sm opacity-70">Search, sort, rename, and revisit palettes you've kept.</p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="glass flex flex-1 items-center gap-2 rounded-xl px-3 py-2.5">
          <FiSearch className="opacity-50" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search palettes…"
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="glass rounded-xl px-3 py-2.5 text-sm"
        >
          <option value="newest">Newest first</option>
          <option value="alphabetical">Alphabetical</option>
        </select>
      </div>

      {loadingSaved ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-40" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="glass rounded-2xl p-10 text-center text-sm opacity-60">
          {saved.length === 0 ? "No palettes saved yet." : "No palettes match your search."}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {filtered.map((p) => (
              <motion.div key={p.id} exit={{ opacity: 0, scale: 0.95 }}>
                <PaletteCard palette={p} onRename={renamePalette} onDelete={removePalette} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
