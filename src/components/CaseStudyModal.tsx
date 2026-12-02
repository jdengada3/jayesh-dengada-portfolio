"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CaseStudy } from "@/data/portfolio";
import { X, CheckCircle2, Layers, AlertCircle } from "lucide-react";

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
}

export function CaseStudyModal({ study, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (study) {
      window.addEventListener("keydown", handleKey);
    }
    return () => window.removeEventListener("keydown", handleKey);
  }, [study, onClose]);

  return (
    <AnimatePresence>
      {study && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 24 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-t-2xl sm:rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] p-5 sm:p-6 md:p-8 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="absolute right-5 top-5 rounded-lg border border-[var(--border)] p-2 text-[var(--text-muted)] transition hover:border-[var(--border-hover)] hover:text-[var(--text)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-2 flex items-center gap-3 font-mono-code text-xs">
              <span className="text-[var(--accent)]">{study.domain}</span>
              <span className="text-[var(--text-dim)]">·</span>
              <span className="text-[var(--text-dim)]">{study.year}</span>
            </div>

            <h3 className="font-display text-2xl font-extrabold text-[var(--text)] pr-10">
              {study.title}
            </h3>
            <p className="mt-2 text-sm text-[var(--text-muted)]">{study.tagline}</p>

            <div className="mt-6 space-y-5">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)] mb-1.5">
                  Overview
                </h4>
                <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                  {study.overview}
                </p>
              </div>

              <div className="rounded-xl border border-[var(--border)] bg-amber-500/5 p-4">
                <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-1.5">
                  <AlertCircle className="h-3.5 w-3.5" />
                  Engineering Challenge
                </h4>
                <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                  {study.challenge}
                </p>
              </div>

              <div>
                <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)] mb-2">
                  <Layers className="h-3.5 w-3.5" />
                  Solution Architecture
                </h4>
                <ul className="space-y-2">
                  {study.architecture.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[var(--text-muted)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-dim)] mb-2">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {study.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-sky-400/20 bg-sky-400/10 px-2.5 py-1 font-mono-code text-xs text-[var(--accent)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
