"use client";

import React from "react";
import { motion, useInView } from "motion/react";
import {
  Server,
  Layout,
  Smartphone,
  Database,
  Wrench,
  Cloud,
  Cpu,
} from "lucide-react";

interface CapabilitiesSceneProps {
  technologies: any[];
}

export function CapabilitiesScene({ technologies = [] }: CapabilitiesSceneProps) {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const backendTech = technologies.filter(
    (t) => t.category?.toUpperCase() === "BACKEND"
  );
  const frontendTech = technologies.filter(
    (t) => t.category?.toUpperCase() === "FRONTEND"
  );
  const mobileTech = technologies.filter(
    (t) => t.category?.toUpperCase() === "MOBILE"
  );
  const dbTech = technologies.filter(
    (t) => t.category?.toUpperCase() === "DATABASE"
  );
  const toolsTech = technologies.filter(
    (t) =>
      (t.category?.toUpperCase() === "TOOLS" ||
        t.category?.toUpperCase() === "DESIGN") &&
      !["docker", "cloudflare-r2", "asaas"].includes(t.slug?.toLowerCase())
  );

  const DOMAIN_GROUPS = [
    {
      title: "Backend & Arquitetura",
      subtitle: "APIs robustas, microsserviços e regras de negócio",
      icon: Server,
      items:
        backendTech.length > 0
          ? backendTech
          : [
              { name: "Java" },
              { name: "Spring Boot" },
              { name: "Node.js" },
              { name: "Fastify" },
              { name: "Express" },
            ],
      iconColor: "var(--accent)",
    },
    {
      title: "Frontend & Aplicações Web",
      subtitle: "Interfaces dinâmicas, SSR e alta performance",
      icon: Layout,
      items:
        frontendTech.length > 0
          ? frontendTech
          : [
              { name: "React" },
              { name: "Angular" },
              { name: "Next.js" },
              { name: "TypeScript" },
              { name: "JavaScript" },
              { name: "TailwindCSS" },
            ],
      iconColor: "var(--text)",
    },
    {
      title: "Mobile & Wear OS",
      subtitle: "Aplicações nativas, notificações e vestíveis",
      icon: Smartphone,
      items:
        mobileTech.length > 0
          ? mobileTech
          : [
              { name: "React Native" },
              { name: "Expo" },
              { name: "Wear OS" },
              { name: "Mobile UI" },
            ],
      iconColor: "var(--accent-secondary)",
    },
    {
      title: "Bancos de Dados & SQL",
      subtitle: "Modelagem relacional, otimização e persistência",
      icon: Database,
      items:
        dbTech.length > 0
          ? dbTech
          : [
              { name: "PostgreSQL" },
              { name: "SQL Server" },
              { name: "MongoDB" },
              { name: "Oracle" },
            ],
      iconColor: "var(--accent)",
    },
    {
      title: "Ferramentas & Integrações",
      subtitle: "Controle de versão, APIs REST e prototipação",
      icon: Wrench,
      items:
        toolsTech.length > 0
          ? toolsTech
          : [
              { name: "Git" },
              { name: "GitHub" },
              { name: "Postman" },
              { name: "Insomnia" },
              { name: "Swagger" },
              { name: "Figma" },
            ],
      iconColor: "var(--text)",
    },
    {
      title: "Cloud, Pagamentos & Integrações",
      subtitle: "Infraestrutura em nuvem, storage e automações",
      icon: Cloud,
      items: [
        { name: "Docker" },
        { name: "Cloudflare R2" },
        { name: "Asaas / Stripe" },
        { name: "Push Notifications" },
      ],
      iconColor: "var(--accent-secondary)",
    },
  ];

  return (
    <section
      id="scene-technologies"
      ref={ref}
      className="relative min-h-screen px-3 sm:px-6 md:px-12 py-12 sm:py-24"
    >
      <div className="w-full max-w-6xl mx-auto space-y-10 sm:space-y-12">
        {/* ── Scene Header ── */}
        <div className="pb-4 border-b border-[var(--border)]">
          <div className="flex items-center gap-3 mb-2">
            <span className="font-mono text-xs text-[var(--accent)] font-bold px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] border border-[var(--border)]">
              05
            </span>
            <span className="font-mono text-xs text-[var(--text-muted)] uppercase tracking-widest font-semibold">
              Stack & Habilidades
            </span>
          </div>
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[var(--text)] tracking-tight">
            Tecnologias & Ferramentas
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-xl mt-1">
            Linguagens, frameworks e ecossistema aplicado na construção de produtos de alta confiabilidade.
          </p>
        </div>

        {/* ── Integrated Domain Panels ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DOMAIN_GROUPS.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 25 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group rounded-[24px] sm:rounded-[32px] border border-[var(--border)] hover:border-[var(--border-strong)] p-6 sm:p-7 flex flex-col transition-all duration-300 shadow-[var(--shadow)] hover:-translate-y-1"
                style={{ background: "var(--card-gradient)" }}
              >
                <div className="min-h-[126px]">
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className="p-3 rounded-2xl bg-[var(--surface-2)] border border-[var(--border)] group-hover:scale-110 transition-transform duration-300"
                      style={{ color: group.iconColor }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <Cpu className="w-4 h-4 text-[var(--text-subtle)] opacity-60" />
                  </div>

                  <h3 className="font-display font-bold text-lg text-[var(--text)] transition-colors">
                    {group.title}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mt-1 line-clamp-2">
                    {group.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap content-start gap-2 pt-5 border-t border-[var(--border)] mt-5 flex-1">
                  {group.items.map((tech: any) => (
                    <span
                      key={tech.name}
                      className="px-3 py-1.5 rounded-xl bg-[var(--surface-2)] hover:bg-[var(--surface-hover)] text-[var(--text)] text-xs font-mono border border-[var(--border)] transition-all hover:scale-105 cursor-default"
                    >
                      {tech.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
