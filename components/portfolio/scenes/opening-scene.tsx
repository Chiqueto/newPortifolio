"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { Landscape } from "../landscape/landscape";
import { SceneNavigator } from "../navigation/scene-navigator";
import { ThemeToggle } from "../navigation/theme-toggle";
import { ArrowDown, Mountain, Code2 } from "lucide-react";

interface OpeningSceneProps {
  profile?: any;
}

export function OpeningScene({ profile }: OpeningSceneProps) {
  const shouldReduceMotion = useReducedMotion();

  const scrollToProjects = () => {
    const el = document.getElementById("scene-projects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="scene-opening"
      className="relative min-h-[100dvh] sm:min-h-screen flex items-center justify-center px-0 sm:px-6 md:px-12 py-0 sm:py-16 overflow-visible"
    >
      <div className="w-full max-w-6xl mx-auto">
        <Landscape>
          {/* ── Top Bar inside the Framed Poster ── */}
          <div className="flex items-center justify-between w-full gap-3">
            {/* Top-Left Monogram / Mountain Emblem */}
            <motion.div
              className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[var(--hero-overlay-bg)] backdrop-blur-md border border-[var(--hero-overlay-border)] text-[var(--hero-overlay-text)] shadow-[var(--shadow)]"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Mountain className="w-3.5 h-3.5 text-[var(--accent-strong)]" />
              <span className="font-mono text-[11px] sm:text-xs tracking-wider font-semibold uppercase">
                LC · 2026
              </span>
            </motion.div>

            {/* Top-Right: Direct Theme Toggle + Scene Navigator */}
            <div className="flex items-center gap-2">
              <ThemeToggle variant="hero" />
              <SceneNavigator
                variant="hero"
                resumeUrl={profile?.resume_url}
                activeScene="scene-opening"
              />
            </div>
          </div>

          {/* ── Center Hero Typography (Poster Focal Point) ── */}
          <div className="flex-1 flex flex-col items-center justify-center text-center my-auto py-6 sm:py-8">
            <motion.div
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-1.5 rounded-full bg-[var(--hero-overlay-bg)] backdrop-blur-md border border-[var(--hero-overlay-border)] text-[var(--hero-overlay-text)] text-[11px] sm:text-sm font-medium mb-3 sm:mb-4 shadow-[var(--shadow)]"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <Code2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[var(--accent-strong)]" />
              <span className="tracking-wide">
                {profile?.name
                  ? profile.name.toUpperCase()
                  : "LUÍS FELIPE MOZER CHIQUETO"}
              </span>
            </motion.div>

            <motion.h1
              className="font-display font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-[var(--hero-title)] tracking-tight uppercase leading-[1.05] sm:leading-[0.95] max-w-4xl"
              style={{ textShadow: "var(--hero-text-shadow)" }}
              initial={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
            >
              SOFTWARE <br className="sm:inline" />
              DEVELOPER
            </motion.h1>

            <motion.div
              className="mt-3 sm:mt-5 flex flex-col items-center gap-1.5 px-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.35 }}
            >
              <p
                className="font-mono text-xs sm:text-sm md:text-base font-semibold text-[var(--hero-subtitle)] tracking-wide text-center"
                style={{ textShadow: "var(--hero-text-shadow)" }}
              >
                Backend · Web · Mobile
              </p>
              <p
                className="text-[11px] sm:text-xs text-[var(--hero-meta)] tracking-wider font-mono text-center"
                style={{ textShadow: "var(--hero-text-shadow)" }}
              >
                Java / Spring Boot · Node.js / TypeScript · React / Next.js · React Native
              </p>
            </motion.div>

            <motion.div
              className="mt-6 sm:mt-8"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <button
                type="button"
                onClick={scrollToProjects}
                className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[var(--accent-strong)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] font-semibold text-xs sm:text-sm shadow-[var(--shadow-accent)] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
              >
                <span>Explorar Projetos</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </button>
            </motion.div>
          </div>

          {/* ── Bottom Bar: Location & Social Links ── */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 text-xs font-mono text-[var(--hero-meta)]">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-strong)] animate-pulse" />
              <span className="text-[11px]">
                {profile?.location || "São Joaquim da Barra, SP"}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] sm:text-xs">
              {profile?.github_url && (
                <a
                  href={profile.github_url}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[var(--hero-title)] transition-colors"
                >
                  github
                </a>
              )}
              {profile?.linkedin_url && (
                <a
                  href={profile.linkedin_url}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[var(--hero-title)] transition-colors"
                >
                  linkedin
                </a>
              )}
              {profile?.instagram_url && (
                <a
                  href={profile.instagram_url}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[var(--hero-title)] transition-colors"
                >
                  instagram
                </a>
              )}
              {profile?.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="hover:text-[var(--hero-title)] transition-colors"
                >
                  email
                </a>
              )}
              {profile?.resume_url && (
                <a
                  href={profile.resume_url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--accent-strong)] hover:text-[var(--hero-title)] font-bold transition-colors"
                >
                  currículo
                </a>
              )}
            </div>
          </div>
        </Landscape>
      </div>
    </section>
  );
}
