"use client";

import React, { useState, useEffect } from "react";
import { OpeningScene } from "./scenes/opening-scene";
import { AboutScene } from "./scenes/about-scene";
import { ProjectsScene } from "./scenes/projects-scene";
import { ExperienceScene } from "./scenes/experience-scene";
import { CapabilitiesScene } from "./scenes/capabilities-scene";
import { ContactScene } from "./scenes/contact-scene";
import { SceneNavigator, SCENES } from "./navigation/scene-navigator";
import { ThemeToggle } from "./navigation/theme-toggle";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUp } from "lucide-react";

interface PortfolioContainerProps {
  profile: any;
  projects: any[];
  experiences: any[];
  education: any[];
  technologies: any[];
}

export function PortfolioContainer({
  profile,
  projects,
  experiences,
  education,
  technologies,
}: PortfolioContainerProps) {
  const [activeScene, setActiveScene] = useState("scene-opening");
  const [showFloatingDock, setShowFloatingDock] = useState(false);

  useEffect(() => {
    const sceneElements = SCENES.map((s) => document.getElementById(s.id)).filter(
      Boolean
    ) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveScene(entry.target.id);
            setShowFloatingDock(entry.target.id !== "scene-opening");
          }
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      }
    );

    sceneElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const currentSceneMeta =
    SCENES.find((s) => s.id === activeScene) || SCENES[0];

  const scrollToTop = () => {
    const el = document.getElementById("scene-opening");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors duration-300 overflow-x-hidden">
      {/* ── Background Subtle Textured Pattern ── */}
      <div
        className="fixed inset-0 pointer-events-none [background-size:24px_24px]"
        style={{
          backgroundImage:
            "radial-gradient(var(--dot-pattern) 1px, transparent 1px)",
        }}
      />

      {/* ── Main Scenes Continuum ── */}
      <main className="relative z-10 w-full flex flex-col space-y-12 sm:space-y-16">
        <OpeningScene profile={profile} />
        <AboutScene profile={profile} education={education} />
        <ProjectsScene projects={projects} />
        <ExperienceScene experiences={experiences} />
        <CapabilitiesScene technologies={technologies} />
        <ContactScene profile={profile} />
      </main>

      {/* ── Floating Navigation Dock (Appears when scrolled past hero) ── */}
      <AnimatePresence>
        {showFloatingDock && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2 p-1.5 sm:p-2 rounded-2xl bg-[var(--surface-glass)] backdrop-blur-md border border-[var(--border)] shadow-[var(--shadow-lg)] text-[var(--text)]"
          >
            {/* Active Scene Indicator Pill */}
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[var(--surface-2)] border border-[var(--border)] font-mono text-xs">
              <span className="text-[var(--accent)] font-bold">
                {currentSceneMeta.number}
              </span>
              <span className="text-[var(--text)] uppercase tracking-wider font-semibold">
                {currentSceneMeta.title}
              </span>
            </div>

            {/* Direct Theme Toggle */}
            <ThemeToggle />

            {/* Quick Scroll To Top Button */}
            <button
              onClick={scrollToTop}
              aria-label="Voltar ao início"
              className="p-2.5 rounded-xl bg-[var(--surface-2)] hover:bg-[var(--surface-hover)] border border-[var(--border)] hover:border-[var(--border-strong)] text-[var(--text)] transition-colors cursor-pointer"
            >
              <ArrowUp size={16} />
            </button>

            {/* 4-Square Scene Navigator Trigger */}
            <SceneNavigator
              resumeUrl={profile?.resume_url}
              activeScene={activeScene}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
