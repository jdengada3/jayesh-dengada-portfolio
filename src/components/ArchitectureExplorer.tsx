"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ARCHITECTURE_LAYERS } from "@/data/portfolio";
import { Cpu, Sparkles } from "lucide-react";

export function ArchitectureExplorer() {
  const [activeId, setActiveId] = useState(ARCHITECTURE_LAYERS[0].id);
  const activeLayer = ARCHITECTURE_LAYERS.find((l) => l.id === activeId) ?? ARCHITECTURE_LAYERS[0];

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 backdrop-blur-xl shadow-2xl">
      <div className="flex items-center justify-between border-b border-[var(--border)] pb-3.5 mb-4">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
        </div>
        <span className="font-mono-code text-xs text-[var(--text-dim)] flex items-center gap-1.5">
          <Cpu className="h-3.5 w-3.5 text-[var(--accent)]" />
          enterprise-genai-ecosystem.arch
        </span>
      </div>

      {/* Interactive Layer Selector */}
      <div className="grid grid-cols-1 gap-2 mb-4 sm:grid-cols-2">
        {ARCHITECTURE_LAYERS.map((layer) => {
          const isActive = layer.id === activeId;
          return (
            <button
              key={layer.id}
              type="button"
              onClick={() => setActiveId(layer.id)}
              className={`relative rounded-xl border p-3 text-left transition-all cursor-pointer ${
                isActive
                  ? "border-[var(--accent)] bg-sky-400/10"
                  : "border-[var(--border)] bg-slate-500/5 hover:border-[var(--border-hover)]"
              }`}
            >
              <span className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--accent)]">
                Layer {layer.step}
              </span>
              <p className="mt-0.5 text-xs font-semibold text-[var(--text)] leading-snug">
                {layer.title}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Layer Detail */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeLayer.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="rounded-xl border border-[var(--border)] bg-slate-950/35 p-4"
        >
          <div className="flex items-center justify-between gap-2 mb-2">
            <h3 className="font-display text-sm font-bold text-[var(--text)]">
              {activeLayer.step} · {activeLayer.title}
            </h3>
            <Sparkles className="h-4 w-4 text-[var(--accent)] shrink-0" />
          </div>
          <p className="text-xs leading-relaxed text-[var(--text-muted)] mb-3">
            {activeLayer.summary}
          </p>
          <div className="flex flex-wrap gap-1.5 mb-3">
            {activeLayer.nodes.map((node) => (
              <span
                key={node}
                className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 py-1 font-mono-code text-[11px] text-[var(--text)]"
              >
                {node}
              </span>
            ))}
          </div>
          <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/20 px-3 py-2 text-[11px] font-medium text-[var(--success)]">
            {activeLayer.highlight}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
