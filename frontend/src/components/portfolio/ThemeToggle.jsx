import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../../theme";

/**
 * Sun / moon theme switch.
 * Track holds both icons; a filled knob slides across and carries the active icon.
 */
export default function ThemeToggle({ className = "" }) {
  const { theme, toggleTheme } = useTheme();
  const isEditorial = theme === "editorial";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      data-testid="theme-toggle"
      data-cursor
      aria-label={`Switch to ${isEditorial ? "neon (dark)" : "editorial (light)"} theme`}
      title={isEditorial ? "Editorial — switch to Neon" : "Neon — switch to Editorial"}
      className={`group relative inline-flex h-9 w-[68px] shrink-0 items-center rounded-full border transition-colors duration-500 ${className}`}
      style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--surface)" }}
    >
      {/* static icons behind the knob */}
      <span className="pointer-events-none absolute inset-0 flex items-center justify-between px-[9px]">
        <Sun size={13} style={{ color: "var(--text-secondary)", opacity: isEditorial ? 0 : 0.85 }} />
        <Moon size={13} style={{ color: "var(--text-secondary)", opacity: isEditorial ? 0.85 : 0 }} />
      </span>

      {/* sliding knob */}
      <motion.span
        className="absolute top-1/2 flex h-7 w-7 items-center justify-center rounded-full"
        style={{ backgroundColor: "var(--accent)", color: "var(--on-accent)" }}
        initial={false}
        animate={{ left: isEditorial ? 3 : 37, y: "-50%" }}
        transition={{ type: "spring", stiffness: 420, damping: 30 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={theme}
            initial={{ rotate: -90, scale: 0.4, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: 90, scale: 0.4, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center"
          >
            {isEditorial ? <Sun size={14} strokeWidth={2.2} /> : <Moon size={14} strokeWidth={2.2} />}
          </motion.span>
        </AnimatePresence>
      </motion.span>

      {/* soft focus ring on hover */}
      <span
        className="pointer-events-none absolute -inset-[3px] rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ border: "1px solid var(--accent)", opacity: undefined }}
      />
    </button>
  );
}
