"use client";

import React, { useMemo } from "react";
import { motion, useInView } from "motion/react";
import Image from "next/image";
import { Calendar, CheckCircle2, TrendingUp, Building2 } from "lucide-react";

interface ExperienceSceneProps {
  experiences: any[];
}

const DEFAULT_COMPANY_LOGOS: Record<string, string> = {
  "Usina Alta Mogiana": "/AltaMogiana.png",
  "ACEDATA Software": "/Acedata.png",
  ACEDATA: "/Acedata.png",
};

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

function parseDateParts(dateStr?: string | null) {
  if (!dateStr) return null;
  const [year, month] = dateStr.split("-").map(Number);
  if (!year) return null;
  return { year, month: month || 1 };
}

function formatMonthYear(dateStr?: string | null) {
  const parts = parseDateParts(dateStr);
  if (!parts) return "";
  const m = MONTH_NAMES[Math.max(0, Math.min(11, parts.month - 1))];
  return `${m}/${parts.year}`;
}

export function ExperienceScene({ experiences = [] }: ExperienceSceneProps) {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const formatDatePeriod = (exp: any) => {
    const startLabel = formatMonthYear(exp.start_date);
    if (exp.current) {
      return startLabel ? `${startLabel} — presente · atual` : "presente · atual";
    }
    const endLabel = formatMonthYear(exp.end_date);
    if (startLabel && endLabel) return `${startLabel} — ${endLabel}`;
    return startLabel || endLabel || "";
  };

  const companyGroups = useMemo(() => {
    const groups: Record<
      string,
      {
        company: string;
        companyLogoUrl: string;
        roles: any[];
        isCurrent: boolean;
        startYear: number;
        endYear: string;
      }
    > = {};
    const orderedKeys: string[] = [];

    experiences.forEach((exp) => {
      const key = exp.company?.trim() || "Empresa";
      const start = parseDateParts(exp.start_date)?.year || 2024;
      const isCurr = Boolean(exp.current);
      const endYearNum = parseDateParts(exp.end_date)?.year;
      const end = isCurr
        ? "PRESENTE"
        : endYearNum
        ? String(endYearNum)
        : "PRESENTE";

      if (!groups[key]) {
        groups[key] = {
          company: exp.company,
          companyLogoUrl:
            exp.company_logo_url ||
            DEFAULT_COMPANY_LOGOS[exp.company] ||
            "/AltaMogiana.png",
          roles: [],
          isCurrent: isCurr,
          startYear: start,
          endYear: end,
        };
        orderedKeys.push(key);
      } else {
        if (isCurr) groups[key].isCurrent = true;
        if (start < groups[key].startYear) groups[key].startYear = start;
        if (isCurr) groups[key].endYear = "PRESENTE";
      }

      groups[key].roles.push(exp);
    });

    orderedKeys.forEach((key) => {
      groups[key].roles.sort((a, b) => {
        if (a.current && !b.current) return -1;
        if (!a.current && b.current) return 1;
        const dateA = a.start_date
          ? a.start_date.localeCompare(b.start_date || "")
          : -1;
        return -dateA;
      });
    });

    return orderedKeys.map((key) => groups[key]);
  }, [experiences]);

  return (
    <section
      id="scene-experience"
      ref={ref}
      className="relative min-h-screen px-3 sm:px-6 md:px-12 py-12 sm:py-24"
    >
      <div className="w-full max-w-5xl mx-auto space-y-10 sm:space-y-12">
        {/* ── Scene Header ── */}
        <div className="pb-4 border-b border-[var(--border)]">
          <div className="flex items-center gap-3 mb-2">
            <span className="font-mono text-xs text-[var(--accent)] font-bold px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] border border-[var(--border)]">
              04
            </span>
            <span className="font-mono text-xs text-[var(--text-muted)] uppercase tracking-widest font-semibold">
              Trajetória & Carreira
            </span>
          </div>
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[var(--text)] tracking-tight">
            Experiência Profissional
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-xl mt-1">
            Atuação em desenvolvimento corporativo, sistemas ERP e indústria sucroalcooleira.
          </p>
        </div>

        {/* ── Visual Journey Timeline ── */}
        <div className="relative space-y-8 sm:space-y-12">
          {companyGroups.map((group, index) => {
            const hasMultipleRoles = group.roles.length > 1;

            return (
              <motion.div
                key={group.company || index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="relative flex items-start gap-4 sm:gap-7 group"
              >
                {/* Main Trail Column */}
                <div className="flex flex-col items-center self-stretch shrink-0 w-5 sm:w-6 pt-6">
                  <div className="w-5 h-5 rounded-full bg-[var(--surface)] border-2 border-[var(--accent)] flex items-center justify-center shadow-[var(--shadow)] shrink-0 z-10 group-hover:scale-125 transition-transform duration-300">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        group.isCurrent
                          ? "bg-[var(--accent)] animate-pulse"
                          : "bg-[var(--text-muted)]"
                      }`}
                    />
                  </div>
                  {index < companyGroups.length - 1 && (
                    <div
                      className="w-0.5 flex-1 my-2"
                      style={{ background: "var(--timeline-track)" }}
                    />
                  )}
                </div>

                {/* Company Card */}
                <div
                  className="flex-1 rounded-[24px] sm:rounded-[32px] border border-[var(--border)] hover:border-[var(--border-strong)] p-6 sm:p-9 pb-8 sm:pb-11 transition-all duration-300 shadow-[var(--shadow)]"
                  style={{ background: "var(--card-gradient)" }}
                >
                  {/* Company Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[var(--border)]">
                    <div className="flex items-center gap-3.5 sm:gap-4">
                      {/* Neutral Logo Container matching theme */}
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[var(--logo-bg)] border border-[var(--logo-border)] p-2 shrink-0 flex items-center justify-center shadow-sm overflow-hidden">
                        <Image
                          src={group.companyLogoUrl}
                          alt={group.company}
                          width={48}
                          height={48}
                          className="object-contain max-h-full"
                        />
                      </div>

                      <div>
                        <h3 className="font-display font-bold text-lg sm:text-xl text-[var(--text)] tracking-tight">
                          {group.company}
                        </h3>
                        <p className="font-mono text-xs text-[var(--accent)] font-medium flex items-center gap-1.5 mt-0.5">
                          <Building2 className="w-3.5 h-3.5" />
                          <span>
                            {hasMultipleRoles
                              ? `Evolução Profissional · ${group.roles.length} Cargos`
                              : "Atuação Corporativa"}
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--surface-2)] border border-[var(--border)] text-xs font-mono text-[var(--text)] shrink-0 self-start sm:self-auto">
                      <Calendar className="w-3.5 h-3.5 text-[var(--accent)]" />
                      <span>
                        {group.startYear} — {group.endYear}
                      </span>
                    </div>
                  </div>

                  {/* Multiple Roles Sub-Timeline */}
                  {hasMultipleRoles ? (
                    <div className="pt-6 space-y-6">
                      {group.roles.map((role, rIdx) => {
                        const rawLines = role.description
                          ? role.description
                              .split("\n")
                              .map((l: string) => l.trim())
                              .filter(Boolean)
                          : [];

                        const isBullets = rawLines.some((l: string) =>
                          /^[•\-\*]/.test(l)
                        );

                        return (
                          <div
                            key={role.id || rIdx}
                            className="flex items-start gap-3.5 sm:gap-4"
                          >
                            <div className="flex flex-col items-center self-stretch shrink-0 w-4 pt-1">
                              <div
                                className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center shrink-0 z-10 ${
                                  role.current
                                    ? "bg-[var(--accent)] border-[var(--surface)] shadow-sm"
                                    : "bg-[var(--surface)] border-[var(--border-strong)]"
                                }`}
                              >
                                {role.current && (
                                  <div className="w-1.5 h-1.5 rounded-full bg-[var(--surface)]" />
                                )}
                              </div>
                              {rIdx < group.roles.length - 1 && (
                                <div
                                  className="w-0.5 flex-1 my-1.5"
                                  style={{ background: "var(--timeline-track)" }}
                                />
                              )}
                            </div>

                            <div className="flex-1 space-y-3 pb-4">
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <h4 className="font-display font-bold text-base sm:text-lg text-[var(--text)]">
                                    {role.role}
                                  </h4>
                                  {role.current ? (
                                    <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--border-strong)] font-semibold flex items-center gap-1">
                                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
                                      Cargo Atual
                                    </span>
                                  ) : rIdx > 0 ? (
                                    <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[var(--surface-2)] text-[var(--text-muted)] border border-[var(--border)] flex items-center gap-1">
                                      <TrendingUp className="w-3 h-3 text-[var(--accent)]" />
                                      Etapa Anterior
                                    </span>
                                  ) : null}
                                </div>

                                <span className="font-mono text-xs text-[var(--text-subtle)]">
                                  {formatDatePeriod(role)}
                                </span>
                              </div>

                              <div className="space-y-2 pt-1 text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed font-sans">
                                {isBullets ? (
                                  rawLines.map((line: string, lIdx: number) => {
                                    const cleanLine = line.replace(
                                      /^[•\-\*]\s*/,
                                      ""
                                    );
                                    return (
                                      <div
                                        key={lIdx}
                                        className="flex items-start gap-2.5"
                                      >
                                        <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                                        <span>{cleanLine}</span>
                                      </div>
                                    );
                                  })
                                ) : (
                                  <p className="bg-[var(--surface-2)] p-3 sm:p-4 rounded-xl border border-[var(--border)]">
                                    {role.description}
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    (() => {
                      const singleRole = group.roles[0];
                      const rawLines = singleRole?.description
                        ? singleRole.description
                            .split("\n")
                            .map((l: string) => l.trim())
                            .filter(Boolean)
                        : [];
                      const isBullets = rawLines.some((l: string) =>
                        /^[•\-\*]/.test(l)
                      );

                      return (
                        <div className="pt-6 space-y-4">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                            <h4 className="font-display font-bold text-base sm:text-lg text-[var(--text)]">
                              {singleRole?.role}
                            </h4>
                            <span className="font-mono text-xs text-[var(--text-subtle)]">
                              {formatDatePeriod(singleRole)}
                            </span>
                          </div>

                          <div className="space-y-2.5 pt-1 text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed font-sans">
                            {isBullets ? (
                              rawLines.map((line: string, lIdx: number) => {
                                const cleanLine = line.replace(
                                  /^[•\-\*]\s*/,
                                  ""
                                );
                                return (
                                  <div
                                    key={lIdx}
                                    className="flex items-start gap-2.5"
                                  >
                                    <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                                    <span>{cleanLine}</span>
                                  </div>
                                );
                              })
                            ) : (
                              <p className="bg-[var(--surface-2)] p-3.5 sm:p-4 rounded-xl border border-[var(--border)]">
                                {singleRole?.description}
                              </p>
                            )}
                          </div>
                        </div>
                      );
                    })()
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
