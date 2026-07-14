import { useState } from "react";
import { motion } from "framer-motion";

const variants = {
  primary: "bg-gradient-to-r from-violet to-teal text-white shadow-lg shadow-violet/20 hover:brightness-110",
  ghost: "glass text-current hover:bg-violet/10",
  outline: "border border-current/20 hover:border-violet/50 text-current",
  subtle: "bg-ink/5 dark:bg-paper/10 text-current hover:bg-ink/10 dark:hover:bg-paper/15",
};

export default function Button({
  children,
  variant = "primary",
  className = "",
  icon: Icon,
  ...props
}) {
  const [ripples, setRipples] = useState([]);

  function handleClick(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const id = Date.now();
    const ripple = { id, x: e.clientX - rect.left, y: e.clientY - rect.top };
    setRipples((r) => [...r, ripple]);
    setTimeout(() => setRipples((r) => r.filter((rp) => rp.id !== id)), 600);
    props.onClick?.(e);
  }

  return (
    <motion.button
      whileTap={{ scale: 0.96 }}
      {...props}
      onClick={handleClick}
      className={`relative overflow-hidden inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 disabled:opacity-40 disabled:pointer-events-none ${variants[variant]} ${className}`}
    >
      {Icon && <Icon className="shrink-0" />}
      {children}
      {ripples.map((r) => (
        <span
          key={r.id}
          className="pointer-events-none absolute rounded-full bg-white/40 animate-ping"
          style={{ left: r.x - 10, top: r.y - 10, width: 20, height: 20 }}
        />
      ))}
    </motion.button>
  );
}
