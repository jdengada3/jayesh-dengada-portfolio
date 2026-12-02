"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROFILE } from "@/data/portfolio";
import {
  Search,
  Compass,
  SunMoon,
  Copy,
  ExternalLink,
  Check,
  X,
} from "lucide-react";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
}

export function CommandPalette({ open, onClose, onToggleTheme }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  const copyText = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedLabel(label);
      setTimeout(() => setCopiedLabel(null), 1500);
    } catch {
      // ignore clipboard errors
    }
  };

  const actions = [
    { id: "about", label: "Go to Architectural Philosophy", group: "Navigate", icon: Compass, run: () => { document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }); onClose(); } },
    { id: "experience", label: "Go to Career Experience", group: "Navigate", icon: Compass, run: () => { document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" }); onClose(); } },
    { id: "projects", label: "Go to Featured Systems", group: "Navigate", icon: Compass, run: () => { document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); onClose(); } },
    { id: "skills", label: "Go to Skills Matrix", group: "Navigate", icon: Compass, run: () => { document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" }); onClose(); } },
    { id: "contact", label: "Go to Contact", group: "Navigate", icon: Compass, run: () => { document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); onClose(); } },
    { id: "theme", label: "Toggle Dark / Light Theme", group: "Actions", icon: SunMoon, run: () => { onToggleTheme(); onClose(); } },
    { id: "copy-email", label: `Copy Email (${PROFILE.email})`, group: "Actions", icon: Copy, run: () => copyText("copy-email", PROFILE.email) },
    { id: "copy-phone", label: `Copy Phone (${PROFILE.phone})`, group: "Actions", icon: Copy, run: () => copyText("copy-phone", PROFILE.phone) },
    { id: "linkedin", label: "Open LinkedIn Profile", group: "Links", icon: ExternalLink, run: () => { window.open(PROFILE.linkedin, "_blank", "noopener,noreferrer"); onClose(); } },
    { id: "github", label: "Open GitHub Profile", group: "Links", icon: ExternalLink, run: () => { window.open(PROFILE.github, "_blank", "noopener,noreferrer"); onClose(); } },
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-24 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
              <Search className="h-4 w-4 text-[var(--text-dim)]" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or jump to section..."
                className="w-full bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--text-dim)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded-md p-1 text-[var(--text-dim)] hover:text-[var(--text)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-sm text-[var(--text-dim)]">
                  No matching commands.
                </p>
              ) : (
                filtered.map((item) => {
                  const Icon = item.icon;
                  const isCopied = copiedLabel === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.run}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-[var(--text-muted)] transition hover:bg-sky-400/10 hover:text-[var(--text)] cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5">
                        {isCopied ? (
                          <Check className="h-4 w-4 text-[var(--success)]" />
                        ) : (
                          <Icon className="h-4 w-4 text-[var(--accent)]" />
                        )}
                        <span>{isCopied ? "Copied to clipboard!" : item.label}</span>
                      </span>
                      <span className="font-mono-code text-[11px] text-[var(--text-dim)]">
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
