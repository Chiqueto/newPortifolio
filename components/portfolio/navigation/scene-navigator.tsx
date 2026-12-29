"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Compass,
  Layers,
  Briefcase,
  Cpu,
  Mail,
  User,
  FileText,
} from "lucide-react";

export interface SceneItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  icon: React.ElementType;
}

export const SCENES: SceneItem[] = [
  {
    id: "scene-opening",
    number: "01",
    title: "Início",
    subtitle: "Pôster Ilustrado & Especialização",
    icon: Compass,
  },
  {
    id: "scene-about",
    number: "02",
    title: "Sobre Mim",
    subtitle: "Perfil, Trajetória e Formação",
    icon: User,
  },
  {
    id: "scene-projects",
    number: "03",
    title: "Projetos",
    subtitle: "Projetos em Destaque & Estudos de Caso",
    icon: Layers,
  },
  {
    id: "scene-experience",
    number: "04",
    title: "Experiência",
    subtitle: "Jornada na Usina Alta Mogiana & ACEDATA",
    icon: Briefcase,
  },
  {
    id: "scene-technologies",
    number: "05",
    title: "Tecnologias",
    subtitle: "Backend, Web, Mobile e Ferramentas",
    icon: Cpu,
  },
  {
    id: "scene-contact",
    number: "06",
    title: "Contato",
    subtitle: "Canais de Comunicação & Currículo",
    icon: Mail,
  },
];

interface SceneNavigatorProps {
  resumeUrl?: string | null;
  activeScene?: string;
  variant?: "default" | "hero";
}

export function SceneNavigator({
  resumeUrl,
  activeScene = "scene-opening",
  variant = "default",
}: SceneNavigatorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
      if (!isOpen && (e.key === "m" || e.key === "M")) {
        setIsOpen((prev) => !prev);
      }
      if (isOpen && ["1", "2", "3", "4", "5", "6"].includes(e.key)) {
        const index = parseInt(e.key, 10) - 1;
        if (SCENES[index]) {
          scrollToScene(SCENES[index].id);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const scrollToScene = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const triggerClasses =
    variant === "hero"
      ? "bg-[var(--hero-overlay-bg)] hover:bg-[var(--hero-overlay-hover)] border-[var(--hero-overlay-border)] text-[var(--hero-overlay-text)]"
      : "bg-[var(--surface-2)] hover:bg-[var(--surface-hover)] border-[var(--border)] hover:border-[var(--border-strong)] text-[var(--text)]";

  const dotPrimary =
    variant === "hero" ? "bg-[var(--hero-overlay-text)]" : "bg-[var(--text)]";
  const dotAccent =
    variant === "hero" ? "bg-[var(--accent-strong)]" : "bg-[var(--accent)]";
  const dotSecondary =
    variant === "hero"
      ? "bg-[var(--accent-secondary)]"
      : "bg-[var(--accent-secondary)]";

  return (
    <>
      {/* ── The 4-Square Button (Trigger) ── */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Abrir navegador de cenas do portfólio"
        className={`group relative flex items-center justify-center p-2.5 sm:p-3 rounded-2xl backdrop-blur-md border transition-all duration-300 shadow-[var(--shadow)] hover:scale-105 active:scale-95 cursor-pointer ${triggerClasses}`}
      >
        <div className="grid grid-cols-2 gap-1.5 w-4 h-4 sm:w-5 sm:h-5">
          <span
            className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-[2px] ${dotPrimary} transition-all duration-300 group-hover:scale-90`}
          />
          <span
            className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-[2px] ${dotAccent} transition-all duration-300 group-hover:scale-110`}
          />
          <span
            className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-[2px] ${dotSecondary} transition-all duration-300 group-hover:scale-110`}
          />
          <span
            className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-[2px] ${dotPrimary} transition-all duration-300 group-hover:scale-90`}
          />
        </div>
        <span className="sr-only">Navegação por Cenas</span>
      </button>

      {/* ── Fullscreen Navigation Modal via React Portal ── */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {isOpen && (
              <motion.div
                onClick={(e) => {
                  if (e.target === e.currentTarget) setIsOpen(false);
                }}
                className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 md:p-10 bg-[var(--overlay)] backdrop-blur-sm transform-gpu will-change-[opacity]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
              >
                <motion.div
                  className="relative w-full max-w-4xl max-h-[88dvh] sm:max-h-[90vh] flex flex-col rounded-[26px] sm:rounded-[36px] bg-[var(--surface)] border border-[var(--border-strong)] p-5 sm:p-8 md:p-10 shadow-[var(--shadow-lg)] text-[var(--text)] overflow-hidden"
                  initial={{ scale: 0.97, opacity: 1, y: 10 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.97, opacity: 0, y: 10 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* Ambient radial glow using accent token */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(circle at 75% 15%, var(--accent-soft), transparent 55%), radial-gradient(circle at 15% 85%, var(--accent-soft), transparent 55%)",
                    }}
                  />

                  {/* Header */}
                  <div className="shrink-0 flex items-center justify-between pb-4 sm:pb-6 border-b border-[var(--border)] relative z-10">
                    <div className="flex items-center gap-3">
                      <div className="grid grid-cols-2 gap-1 w-4 h-4">
                        <span className="w-1.5 h-1.5 rounded-[1px] bg-[var(--accent)]" />
                        <span className="w-1.5 h-1.5 rounded-[1px] bg-[var(--text)]" />
                        <span className="w-1.5 h-1.5 rounded-[1px] bg-[var(--accent-secondary)]" />
                        <span className="w-1.5 h-1.5 rounded-[1px] bg-[var(--accent)]" />
                      </div>
                      <div>
                        <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-[var(--text)]">
                          Navegação por Cenas
                        </h2>
                        <p className="text-[11px] sm:text-xs text-[var(--text-muted)] font-mono">
                          Selecione uma seção ou pressione 1-6 no teclado
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      aria-label="Fechar menu"
                      className="p-2 sm:p-2.5 rounded-full bg-[var(--surface-2)] hover:bg-[var(--surface-hover)] border border-[var(--border)] hover:border-[var(--border-strong)] text-[var(--text)] transition-colors cursor-pointer"
                    >
                      <X size={17} />
                    </button>
                  </div>

                  {/* 6 Scenes Grid */}
                  <div
                    className="flex-1 overflow-y-auto overscroll-contain py-4 sm:py-6 pr-1 sm:pr-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 [scrollbar-width:thin] relative z-10"
                    style={{ scrollbarColor: "var(--scrollbar-thumb) transparent" }}
                  >
                    {SCENES.map((scene) => {
                      const Icon = scene.icon;
                      const isActive = activeScene === scene.id;

                      return (
                        <button
                          key={scene.id}
                          type="button"
                          onClick={() => scrollToScene(scene.id)}
                          className={`group text-left p-4 sm:p-5 rounded-2xl border transition-all duration-200 relative overflow-hidden flex flex-col justify-between min-h-[105px] sm:min-h-[120px] cursor-pointer ${
                            isActive
                              ? "bg-[var(--surface-hover)] border-[var(--border-strong)] shadow-[var(--shadow)]"
                              : "bg-[var(--surface-2)] hover:bg-[var(--surface-hover)] border-[var(--border)] hover:border-[var(--border-strong)]"
                          }`}
                        >
                          {isActive && (
                            <div
                              className="absolute top-0 left-0 bottom-0 w-1"
                              style={{ background: "var(--accent)" }}
                            />
                          )}

                          <div className="flex items-start justify-between mb-2">
                            <span className="font-mono text-[11px] sm:text-xs font-semibold px-2 py-0.5 rounded-md bg-[var(--surface)] text-[var(--accent)] border border-[var(--border)]">
                              {scene.number}
                            </span>
                            <div className="p-1.5 sm:p-2 rounded-xl bg-[var(--surface)] text-[var(--accent)] group-hover:scale-110 transition-transform">
                              <Icon size={16} />
                            </div>
                          </div>

                          <div className="mt-auto pt-1 space-y-0.5">
                            <h3 className="font-bold text-sm sm:text-base text-[var(--text)] leading-snug">
                              {scene.title}
                            </h3>
                            <p className="text-[11px] sm:text-xs text-[var(--text-muted)] line-clamp-2 leading-relaxed">
                              {scene.subtitle}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Bottom Actions */}
                  <div className="shrink-0 flex flex-wrap items-center justify-between gap-3 pt-3 sm:pt-4 border-t border-[var(--border)] text-[11px] sm:text-xs text-[var(--text-muted)] font-mono relative z-10">
                    <span className="truncate font-medium">
                      Luís Felipe Mozer Chiqueto
                    </span>
                    {resumeUrl && (
                      <a
                        href={resumeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--accent-soft)] hover:bg-[var(--accent-strong)] border border-[var(--border)] text-[var(--text)] hover:text-[var(--accent-contrast)] font-semibold transition-colors"
                      >
                        <FileText size={12} />
                        <span>Download CV</span>
                      </a>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
