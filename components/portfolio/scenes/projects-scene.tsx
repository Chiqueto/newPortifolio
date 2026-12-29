"use client";

import React, { useState } from "react";
import { motion, useInView } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Github,
  ExternalLink,
  Smartphone,
  Globe,
  Server,
  FolderGit2,
} from "lucide-react";

interface ProjectsSceneProps {
  projects: any[];
}

const DEFAULT_SLUG_IMAGES: Record<string, string> = {
  marcala: "/marcala.png",
  trainvy: "/trainvy.png",
  setvision: "/setvision.png",
  smartrep: "/smartrep.png",
  "gym-twin": "/gym-twin.png",
  "digital-twin-biomecanica": "/digital-twin-biomecanica.png",
  "papo-torto": "/papo-torto.png",
  "class-line-backend": "/LOGIN-ADMIN.svg",
  "gestao-de-beneficios": "/gestao-de-beneficios.png",
  pokedex: "/capa_pokedex.png",
  "gta-zombie-3d": "/gta-zombie.png",
  "plann-er": "/plann.er.png",
  "doutor-agenda": "/doutor_agenda.png",
  "fsw-barber": "/fsw.png",
  virtuafab: "/virtuafab.png",
  gameverser: "/capa_gameverser.png",
  "pokedex-mobile": "/capa_pokedex_mobile.png",
  "chat-websocket": "/chat_websocket.png",
  "to-do-list": "/todolist.png",
};

const STUDY_PROJECT_SLUGS = new Set(["pokedex", "gta-zombie-3d"]);

export function ProjectsScene({ projects = [] }: ProjectsSceneProps) {
  const [filter, setFilter] = useState<string>("ALL");
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const categories = [
    { label: "Todos", value: "ALL" },
    { label: "Web", value: "WEB" },
    { label: "Mobile", value: "MOBILE" },
    { label: "Backend", value: "BACKEND" },
    { label: "3D & Games", value: "GAMES" },
  ];

  const filteredProjects = projects.filter((p) => {
    if (filter === "ALL") return true;
    const type = p.project_type?.toUpperCase();
    if (filter === "GAMES")
      return type === "GAMES" || type === "OTHER" || type === "3D" || type === "GAME";
    return type === filter;
  });

  const featuredShowcase = filteredProjects.filter(
    (p) => !STUDY_PROJECT_SLUGS.has(p.slug)
  );
  const studyProjects = filteredProjects.filter((p) =>
    STUDY_PROJECT_SLUGS.has(p.slug)
  );

  return (
    <section
      id="scene-projects"
      ref={ref}
      className="relative min-h-screen px-3 sm:px-6 md:px-12 py-12 sm:py-24"
    >
      <div className="w-full max-w-6xl mx-auto space-y-8 sm:space-y-10">
        {/* ── Scene Header ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-4 border-b border-[var(--border)]">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="font-mono text-xs text-[var(--accent)] font-bold px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] border border-[var(--border)]">
                03
              </span>
              <span className="font-mono text-xs text-[var(--text-muted)] uppercase tracking-widest font-semibold">
                Projetos & Estudos de Caso
              </span>
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[var(--text)] tracking-tight">
              Projetos em Destaque
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-xl mt-1">
              Aplicações web, mobile e sistemas completos desenvolvidos com foco em performance e regras de negócio reais.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[var(--surface)] border border-[var(--border)] shadow-[var(--shadow)] self-start md:self-auto">
            {categories.map((cat) => (
              <button
                type="button"
                key={cat.value}
                onClick={() => setFilter(cat.value)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-medium transition-all duration-200 cursor-pointer ${
                  filter === cat.value
                    ? "bg-[var(--accent-strong)] text-[var(--accent-contrast)] font-bold shadow-sm"
                    : "text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--surface-2)]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* ── Projects Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {featuredShowcase.map((project, index) => {
            const imageSrc =
              project.thumbnail_url ||
              project.cover_image_url ||
              DEFAULT_SLUG_IMAGES[project.slug];

            const stack = project.tech_stack
              ? Array.isArray(project.tech_stack)
                ? project.tech_stack
                : String(project.tech_stack)
                    .split(",")
                    .map((s: string) => s.trim())
              : [];

            return (
              <motion.article
                key={project.id || project.slug}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="group relative rounded-[28px] sm:rounded-[36px] border border-[var(--border)] hover:border-[var(--border-strong)] transition-all duration-300 overflow-hidden shadow-[var(--shadow)] hover:shadow-[var(--shadow-lg)] flex flex-col justify-between"
                style={{ background: "var(--card-gradient-v)" }}
              >
                {/* Viewport Header Bar */}
                <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--border)] bg-[var(--surface-2)]">
                  <div className="flex items-center gap-2">
                    {project.project_type?.toUpperCase() === "MOBILE" ? (
                      <Smartphone className="w-3.5 h-3.5 text-[var(--accent)]" />
                    ) : project.project_type?.toUpperCase() === "BACKEND" ? (
                      <Server className="w-3.5 h-3.5 text-[var(--accent)]" />
                    ) : (
                      <Globe className="w-3.5 h-3.5 text-[var(--accent)]" />
                    )}
                    <span className="font-mono text-[11px] text-[var(--text-muted)] uppercase tracking-wider font-semibold">
                      {project.project_type || "APP"}
                    </span>
                  </div>

                  {project.status && (
                    <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-[var(--status-bg)] text-[var(--status-text)] border border-[var(--status-border)] font-semibold">
                      {project.status.replace(/_/g, " ")}
                    </span>
                  )}
                </div>

                {/* Visual Window / Image */}
                <div className="relative aspect-[16/10] w-full bg-[var(--surface-2)] overflow-hidden">
                  {imageSrc ? (
                    <Image
                      src={imageSrc}
                      alt={project.title}
                      fill
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div
                      className="w-full h-full flex flex-col items-center justify-center p-6 text-center"
                      style={{ background: "var(--card-gradient)" }}
                    >
                      <FolderGit2 className="w-12 h-12 text-[var(--accent)] opacity-60 mb-2" />
                      <span className="font-display font-bold text-2xl text-[var(--text)] uppercase tracking-tight">
                        {project.title}
                      </span>
                      <span className="text-xs text-[var(--text-muted)] font-mono mt-1">
                        Estudo de Caso & Arquitetura
                      </span>
                    </div>
                  )}

                  <div
                    className="absolute inset-x-0 bottom-0 h-14 pointer-events-none"
                    style={{ background: "var(--image-fade)" }}
                  />
                </div>

                {/* Content & Tech Badges */}
                <div className="p-6 sm:p-7 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-[var(--text)] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--text-muted)] line-clamp-2 leading-relaxed">
                      {project.short_description ||
                        "Aplicação desenvolvida com foco em arquitetura escalável e experiência do usuário."}
                    </p>
                  </div>

                  {stack.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {stack.slice(0, 5).map((tech: string) => (
                        <span
                          key={tech}
                          className="font-mono text-[10px] px-2.5 py-1 rounded-lg bg-[var(--surface-2)] text-[var(--text)] border border-[var(--border)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-4 border-t border-[var(--border)]">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[var(--accent)] hover:opacity-80 transition-opacity"
                    >
                      <span>Ver Estudo de Caso</span>
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Link>

                    <div className="flex items-center gap-2">
                      {project.repository_url && (
                        <a
                          href={project.repository_url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Repositório do ${project.title}`}
                          className="p-2 rounded-xl bg-[var(--surface-2)] hover:bg-[var(--surface-hover)] text-[var(--text)] border border-[var(--border)] hover:border-[var(--border-strong)] transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {project.live_url && (
                        <a
                          href={project.live_url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Acessar demo de ${project.title}`}
                          className="p-2 rounded-xl bg-[var(--surface-2)] hover:bg-[var(--surface-hover)] text-[var(--text)] border border-[var(--border)] hover:border-[var(--border-strong)] transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* ── Studies & Other Projects ── */}
        {studyProjects.length > 0 && (
          <div className="pt-8 border-t border-[var(--border)] space-y-5">
            <div>
              <p className="font-mono text-xs text-[var(--accent)] uppercase tracking-widest font-semibold">
                Estudos & Outros
              </p>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                Projetos acadêmicos e experimentos de aprendizado mantidos para registro de evolução.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {studyProjects.map((project) => {
                const imageSrc =
                  project.thumbnail_url ||
                  project.cover_image_url ||
                  DEFAULT_SLUG_IMAGES[project.slug];

                const stack = project.tech_stack
                  ? Array.isArray(project.tech_stack)
                    ? project.tech_stack
                    : String(project.tech_stack)
                        .split(",")
                        .map((s: string) => s.trim())
                  : [];

                return (
                  <article
                    key={project.id || project.slug}
                    className="group flex flex-col sm:flex-row items-stretch rounded-2xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-strong)] shadow-[var(--shadow)] overflow-hidden transition-colors"
                  >
                    <div className="relative w-full sm:w-36 h-32 sm:h-auto shrink-0 bg-[var(--surface-2)]">
                      {imageSrc ? (
                        <Image
                          src={imageSrc}
                          alt={project.title}
                          fill
                          className="object-cover object-top opacity-95 group-hover:opacity-100 transition-opacity"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <FolderGit2 className="w-7 h-7 text-[var(--accent)] opacity-60" />
                        </div>
                      )}
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-display font-semibold text-base text-[var(--text)]">
                            {project.title}
                          </h3>
                          <span className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-[var(--surface-2)] text-[var(--text-muted)] border border-[var(--border)]">
                            Estudo
                          </span>
                        </div>
                        <p className="text-xs text-[var(--text-muted)] line-clamp-2 mt-1">
                          {project.short_description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1">
                        <div className="flex flex-wrap gap-1">
                          {stack.slice(0, 3).map((tech: string) => (
                            <span
                              key={tech}
                              className="font-mono text-[9px] px-2 py-0.5 rounded bg-[var(--surface-2)] text-[var(--text)] border border-[var(--border)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {project.repository_url && (
                            <a
                              href={project.repository_url}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`Repositório do ${project.title}`}
                              className="p-1.5 rounded-lg bg-[var(--surface-2)] hover:bg-[var(--surface-hover)] text-[var(--text)] border border-[var(--border)] transition-colors"
                            >
                              <Github className="w-3 h-3" />
                            </a>
                          )}
                          {project.live_url && (
                            <a
                              href={project.live_url}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`Acessar demo de ${project.title}`}
                              className="p-1.5 rounded-lg bg-[var(--surface-2)] hover:bg-[var(--surface-hover)] text-[var(--text)] border border-[var(--border)] transition-colors"
                            >
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                          <Link
                            href={`/projects/${project.slug}`}
                            aria-label={`Ver detalhes de ${project.title}`}
                            className="p-1.5 rounded-lg bg-[var(--surface-2)] hover:bg-[var(--surface-hover)] text-[var(--accent)] border border-[var(--border)] transition-colors"
                          >
                            <ArrowUpRight className="w-3 h-3" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
