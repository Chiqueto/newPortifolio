"use client";

import React, { useState } from "react";
import { motion, useInView } from "motion/react";
import {
  Mail,
  Github,
  Linkedin,
  Instagram,
  FileText,
  Copy,
  Check,
  ArrowUp,
  MapPin,
  Send,
} from "lucide-react";

interface ContactSceneProps {
  profile?: any;
}

export function ContactScene({ profile }: ContactSceneProps) {
  const [copied, setCopied] = useState(false);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const email = profile?.email || "lfchiqueto@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const scrollToTop = () => {
    const el = document.getElementById("scene-opening");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="scene-contact"
      ref={ref}
      className="relative min-h-screen flex flex-col justify-between px-3 sm:px-6 md:px-12 pt-12 pb-28 sm:pt-24 sm:pb-24 overflow-hidden"
    >
      <div className="w-full max-w-5xl mx-auto my-auto space-y-10 sm:space-y-12">
        <div
          className="relative rounded-[26px] sm:rounded-[44px] border border-[var(--border)] p-6 sm:p-12 md:p-16 shadow-[var(--shadow-lg)] overflow-hidden text-center"
          style={{ background: "var(--card-gradient-v)" }}
        >
          {/* Subtle ambient dots */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-10 left-1/4 w-1 h-1 rounded-full bg-[var(--star-color)] animate-pulse" />
            <div className="absolute top-20 right-1/3 w-1.5 h-1.5 rounded-full bg-[var(--star-color)] animate-pulse" />
            <div className="absolute top-36 left-1/3 w-1 h-1 rounded-full bg-[var(--accent)] opacity-45" />
            <div className="absolute top-28 right-1/4 w-1 h-1 rounded-full bg-[var(--star-color)]" />
            <div className="absolute top-14 right-16 w-1 h-1 rounded-full bg-[var(--star-color)]" />
          </div>

          {/* Silhouette Forest Horizon */}
          <div className="absolute inset-x-0 bottom-0 pointer-events-none h-32 overflow-hidden">
            <svg
              viewBox="0 0 1200 150"
              preserveAspectRatio="none"
              className="w-full h-full"
              style={{ fill: "var(--silhouette-fill)" }}
            >
              <path d="M0 80 L20 40 L35 75 L50 30 L65 70 L90 20 L115 65 L145 35 L175 75 L210 25 L245 70 L285 40 L320 80 L360 30 L400 75 L450 20 L500 70 L550 35 L600 75 L650 25 L700 70 L750 40 L800 80 L850 30 L900 75 L950 20 L1000 65 L1050 35 L1100 75 L1150 25 L1200 60 L1200 150 L0 150 Z" />
            </svg>
          </div>

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <motion.div
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[var(--accent-soft)] border border-[var(--border)] text-[var(--accent)] text-xs font-mono font-semibold"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
            >
              <Send className="w-3.5 h-3.5" />
              <span>06 · CONTATO & CONEXÃO</span>
            </motion.div>

            <motion.h2
              className="font-display font-extrabold text-3xl sm:text-5xl text-[var(--text)] tracking-tight leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
            >
              Vamos construir o próximo projeto juntos?
            </motion.h2>

            <motion.p
              className="text-sm sm:text-base text-[var(--text-muted)] font-sans leading-relaxed"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
            >
              Estou sempre aberto a novos desafios de engenharia, posições de desenvolvimento e colaborações em produtos inovadores.
            </motion.p>

            {/* Email Copy Card */}
            <motion.div
              className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3"
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-[var(--surface-2)] border border-[var(--border)] text-[var(--text)] font-mono text-sm shadow-sm">
                <Mail className="w-4 h-4 text-[var(--accent)]" />
                <span>{email}</span>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[var(--accent-strong)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] font-bold text-xs font-mono transition-all hover:scale-105 active:scale-95 shadow-[var(--shadow-accent)] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copiar E-mail</span>
                  </>
                )}
              </button>
            </motion.div>

            {/* Social Links Row */}
            <motion.div
              className="flex flex-wrap items-center justify-center gap-3 pt-4"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
            >
              {profile?.linkedin_url && (
                <a
                  href={profile.linkedin_url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--surface-2)] hover:bg-[var(--surface-hover)] border border-[var(--border)] hover:border-[var(--border-strong)] text-[var(--text)] text-xs font-mono transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <span>LinkedIn</span>
                </a>
              )}

              {profile?.github_url && (
                <a
                  href={profile.github_url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--surface-2)] hover:bg-[var(--surface-hover)] border border-[var(--border)] hover:border-[var(--border-strong)] text-[var(--text)] text-xs font-mono transition-colors"
                >
                  <Github className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <span>GitHub</span>
                </a>
              )}

              {profile?.instagram_url && (
                <a
                  href={profile.instagram_url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--surface-2)] hover:bg-[var(--surface-hover)] border border-[var(--border)] hover:border-[var(--border-strong)] text-[var(--text)] text-xs font-mono transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <span>Instagram</span>
                </a>
              )}

              {profile?.resume_url && (
                <a
                  href={profile.resume_url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--surface-2)] hover:bg-[var(--surface-hover)] border border-[var(--border)] hover:border-[var(--border-strong)] text-[var(--text)] text-xs font-mono transition-colors"
                >
                  <FileText className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <span>Currículo</span>
                </a>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── Ambient Footer ── */}
      <footer className="w-full max-w-5xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[var(--border)] text-xs font-mono text-[var(--text-muted)]">
        <div className="flex items-center gap-2">
          <MapPin className="w-3.5 h-3.5 text-[var(--accent)]" />
          <span>{profile?.location || "São Joaquim da Barra, SP"} · Brasil</span>
        </div>

        <p>© {new Date().getFullYear()} · Luís Felipe Mozer Chiqueto</p>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 text-[var(--text-muted)] hover:text-[var(--text)] transition-colors cursor-pointer group"
        >
          <span>Retornar ao Início</span>
          <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform text-[var(--accent)]" />
        </button>
      </footer>
    </section>
  );
}
