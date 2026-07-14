import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex h-24 w-full max-w-xs overflow-hidden rounded-2xl shadow-lg"
      >
        {["#7c5cfc", "#22d3b0", "#f5a623", "#fb7185"].map((c) => (
          <div key={c} style={{ backgroundColor: c }} className="flex-1" />
        ))}
      </motion.div>
      <h1 className="font-display text-3xl font-semibold">404 — Off the palette</h1>
      <p className="max-w-sm text-sm opacity-70">
        This page doesn't exist. Let's get you back to a color you recognize.
      </p>
      <Link
        to="/"
        className="mt-2 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet to-teal px-5 py-2.5 text-sm font-medium text-white"
      >
        Back to dashboard
      </Link>
    </div>
  );
}
