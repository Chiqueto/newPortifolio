"use client";

import React from "react";
import { motion, useInView } from "motion/react";
import Image from "next/image";
import { MapPin, GraduationCap, Briefcase, Award, ArrowUpRight } from "lucide-react";

interface AboutSceneProps {
  profile?: any;
  education?: any[];
}

const MONTH_NAMES = [
  "jan",
  "fev",
  "mar",
  "abr",
  "mai",
  "jun",
  "jul",
  "ago",
  "set",
  "out",
  "nov",
  "dez",
];

function formatEduPeriod(edu: any) {
  const parseYM = (dateStr?: string | null) => {
    if (!dateStr) return null;
    const [y, m] = dateStr.split("-").map(Number);
    if (!y) return null;
    return { year: y, month: m || 1 };
  };

  const start = parseYM(edu.start_date);
  const end = parseYM(edu.end_date);
  const startLabel = start ? String(start.year) : "";

  if (!end) {
    return startLabel ? `${startLabel} — em andamento` : "Em andamento";
  }

  const now = new Date();
  const endIsFuture =
    Boolean(edu.current) ||
    end.year > now.getFullYear() ||
    (end.year === now.getFullYear() && end.month > now.getMonth() + 1);

  if (endIsFuture) {
    const monthLabel = MONTH_NAMES[Math.max(0, Math.min(11, end.month - 1))];
    return `${startLabel} — ${monthLabel}/${end.year} (previsão)`;
  }

  return `${startLabel} — ${end.year} · concluído`;
}

export function AboutScene({ profile, education = [] }: AboutSceneProps) {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const sortedEducation = React.useMemo(
    () =>
      [...education].sort((a, b) => {
        const orderA = typeof a.sort_order === "number" ? a.sort_order : 99;
        const orderB = typeof b.sort_order === "number" ? b.sort_order : 99;
        if (orderA !== orderB) return orderA - orderB;
        return String(b.end_date || "").localeCompare(String(a.end_date || ""));
      }),
    [education]
  );

  const bioParagraphs = profile?.bio
    ? profile.bio.split("\n\n").filter(Boolean)
    : [];

  return (
    <section
      id="scene-about"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center px-3 sm:px-6 md:px-12 py-12 sm:py-24"
    >
      <div className="w-full max-w-6xl mx-auto">
        <div
          className="relative rounded-[26px] sm:rounded-[44px] border border-[var(--border)] p-5 sm:p-10 md:p-14 shadow-[var(--shadow-lg)] overflow-hidden"
          style={{ background: "var(--card-gradient-v)" }}
        >
          {/* Subtle Vector Landscape Backdrop */}
          <div className="absolute inset-x-0 bottom-0 pointer-events-none h-48 overflow-hidden">
            <svg
              viewBox="0 0 1200 200"
              preserveAspectRatio="none"
              className="w-full h-full"
              style={{ fill: "var(--silhouette-fill)" }}
            >
              <path d="M0 140 L30 110 L60 135 L90 95 L130 140 L180 85 L220 130 L280 70 L340 135 L400 90 L460 130 L520 80 L580 125 L650 75 L710 130 L780 85 L840 135 L910 90 L980 130 L1050 80 L1120 125 L1200 90 L1200 200 L0 200 Z" />
            </svg>
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* ── Left Column: Avatar & Education ── */}
            <motion.div
              className="lg:col-span-5 flex flex-col items-center text-center"
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <div className="relative group">
                <div
                  className="absolute -inset-3 rounded-full opacity-45 blur-md group-hover:opacity-70 transition-opacity duration-500"
                  style={{
                    background:
                      "linear-gradient(to top right, var(--accent-secondary), var(--accent-strong))",
                  }}
                />

                <div className="relative w-36 h-36 sm:w-56 sm:h-56 rounded-full p-1.5 sm:p-2 bg-[var(--surface-2)] border-2 border-[var(--border-strong)] shadow-[var(--shadow)] overflow-hidden">
                  <div className="w-full h-full rounded-full overflow-hidden relative bg-[var(--surface-hover)]">
                    <Image
                      src={profile?.avatar_url || "/profile_pic_cartoon.png"}
                      alt={profile?.name || "Luís Felipe Chiqueto"}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>

                <div className="absolute -bottom-2 right-2 sm:right-4 px-3 py-1 rounded-full bg-[var(--accent-strong)] text-[var(--accent-contrast)] font-bold text-[11px] font-mono shadow-[var(--shadow)] border border-[var(--border-strong)] flex items-center gap-1">
                  <Award className="w-3.5 h-3.5" />
                  <span>DEV JR</span>
                </div>
              </div>

              <div className="mt-6 space-y-1">
                <h3 className="font-display font-bold text-2xl text-[var(--text)] tracking-tight">
                  {profile?.name || "Luís Felipe Mozer Chiqueto"}
                </h3>
                <p className="font-mono text-sm text-[var(--accent)] font-semibold">
                  {profile?.headline || "Full Stack Developer · Web & Mobile"}
                </p>
                <div className="flex items-center justify-center gap-1.5 text-xs text-[var(--text-muted)] pt-1 font-mono">
                  <MapPin className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <span>{profile?.location || "São Joaquim da Barra, SP"}</span>
                </div>
              </div>

              {/* Education Highlights */}
              <div className="w-full mt-6 pt-6 border-t border-[var(--border)] space-y-2.5 text-left">
                <p className="font-mono text-[11px] text-[var(--text-muted)] uppercase tracking-widest font-semibold text-center mb-3">
                  Formação Acadêmica
                </p>
                {sortedEducation.slice(0, 3).map((edu) => (
                  <div
                    key={edu.id}
                    className="p-2.5 rounded-xl bg-[var(--surface-2)] border border-[var(--border)] flex items-start gap-2.5"
                  >
                    <GraduationCap className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[var(--text)] truncate">
                        {edu.course}
                      </p>
                      <p className="text-[11px] text-[var(--text-muted)]">
                        {edu.institution}
                        {edu.degree ? ` · ${edu.degree}` : ""}
                      </p>
                      <p className="text-[10px] font-mono text-[var(--accent)] font-medium mt-0.5">
                        {formatEduPeriod(edu)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* ── Right Column: Narrative & Pillars ── */}
            <motion.div
              className="lg:col-span-7 space-y-6"
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.15 }}
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-[var(--accent)] font-bold px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] border border-[var(--border)]">
                  02
                </span>
                <span className="font-mono text-xs text-[var(--text-muted)] uppercase tracking-widest font-semibold">
                  Sobre Mim & Perfil
                </span>
              </div>

              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[var(--text)] tracking-tight">
                Construindo experiências digitais sólidas da arquitetura à interface.
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-[var(--text-muted)] leading-relaxed font-sans">
                {bioParagraphs.length > 0 ? (
                  bioParagraphs.map((paragraph: string, idx: number) => (
                    <p key={idx}>{paragraph}</p>
                  ))
                ) : (
                  <p>
                    Auxiliar de Desenvolvimento de Sistemas Jr. na Usina Alta Mogiana e formado em Engenharia de Software pela UNIFACEF (dez/2026), construindo sistemas em produção, APIs REST em Java (Spring Boot) e Node.js (TypeScript), interfaces com React, Next.js e Angular, e produtos SaaS ponta a ponta.
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                <div className="p-4 rounded-2xl bg-[var(--surface-2)] border border-[var(--border)]">
                  <div className="flex items-center gap-2 text-[var(--accent)] font-semibold text-xs font-mono mb-1">
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>Sistemas em Produção</span>
                  </div>
                  <p className="text-xs text-[var(--text-muted)]">
                    Auxiliar de Desenvolvimento de Sistemas Jr. na Usina Alta Mogiana (desde jan/2026), atuando com Oracle PL/SQL, Angular corporativo e regras de negócio críticas.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[var(--surface-2)] border border-[var(--border)]">
                  <div className="flex items-center gap-2 text-[var(--accent)] font-semibold text-xs font-mono mb-1">
                    <Award className="w-3.5 h-3.5" />
                    <span>Engenharia & Produtos SaaS</span>
                  </div>
                  <p className="text-xs text-[var(--text-muted)]">
                    Formado em Engenharia de Software pela UNIFACEF (dez/2026), desenvolvendo APIs REST em Java e Node.js, web apps modernos e mobile.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {profile?.resume_url && (
                  <a
                    href={profile.resume_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--accent-strong)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] font-semibold text-xs sm:text-sm transition-all hover:scale-105 active:scale-95 shadow-[var(--shadow-accent)]"
                  >
                    <span>Currículo Completo</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
                <a
                  href="#scene-contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--surface-2)] hover:bg-[var(--surface-hover)] text-[var(--text)] font-medium text-xs sm:text-sm border border-[var(--border)] hover:border-[var(--border-strong)] transition-colors"
                >
                  <span>Vamos conversar</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
