import { getPublicProjectBySlug } from "@/features/public/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Github, ExternalLink, Layers, FolderGit2 } from "lucide-react";
import { ThemeToggle } from "@/components/portfolio/navigation/theme-toggle";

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

export default async function ProjectPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const project = await getPublicProjectBySlug(slug);

  if (!project) notFound();

  const stack: string[] = project.tech_stack
    ? Array.isArray(project.tech_stack)
      ? project.tech_stack
      : String(project.tech_stack)
          .split(",")
          .map((s: string) => s.trim())
    : [];

  const statusLabel = project.status
    ? project.status.replace(/_/g, " ").toUpperCase()
    : null;

  const displayImage =
    project.cover_image_url ||
    project.thumbnail_url ||
    DEFAULT_SLUG_IMAGES[project.slug];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors duration-300 flex flex-col">
      {/* Top bar */}
      <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--surface-glass)] backdrop-blur-md text-[var(--text)]">
        <div className="px-4 sm:px-6 py-3 flex items-center justify-between gap-3 max-w-5xl mx-auto w-full">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs font-mono text-[var(--text)] hover:text-[var(--accent)] transition-colors"
          >
            <ArrowLeft size={14} className="text-[var(--accent)]" />
            <span>Voltar ao Portfólio</span>
          </Link>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-xs font-mono">
              <span className="text-[var(--text-muted)] uppercase tracking-widest">
                Estudo de Caso
              </span>
              <span className="text-[var(--accent)]">/</span>
              <span className="text-[var(--text)] font-semibold uppercase tracking-wider">
                {project.title}
              </span>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-10 space-y-8">
        {/* Header Hero Card */}
        <div
          className="rounded-[28px] sm:rounded-[36px] border border-[var(--border)] text-[var(--text)] overflow-hidden shadow-[var(--shadow-lg)]"
          style={{ background: "var(--card-gradient)" }}
        >
          <div className="flex items-center gap-3 px-6 py-3.5 border-b border-[var(--border)] bg-[var(--surface-2)]">
            {statusLabel && (
              <span className="font-mono text-xs text-[var(--status-text)] uppercase tracking-wider font-semibold">
                {statusLabel}
              </span>
            )}
            {project.project_type && (
              <>
                <div className="h-3 w-px bg-[var(--border)]" />
                <span className="font-mono text-[11px] text-[var(--text-muted)] uppercase tracking-wider">
                  {project.project_type}
                </span>
              </>
            )}
          </div>

          <div className="p-6 sm:p-10 flex flex-col md:flex-row gap-8 justify-between">
            <div className="flex-1 space-y-4">
              <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-[var(--text)] uppercase tracking-tight leading-tight">
                {project.title}
              </h1>
              {project.short_description && (
                <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed max-w-xl">
                  {project.short_description}
                </p>
              )}
              <div className="flex flex-wrap gap-2.5 pt-2">
                {project.live_url && (
                  <Link
                    href={project.live_url}
                    target="_blank"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[var(--accent-strong)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] font-semibold text-xs font-mono transition-all hover:scale-105 active:scale-95 shadow-[var(--shadow-accent)]"
                  >
                    <ExternalLink size={13} /> Demo ao vivo
                  </Link>
                )}
                {project.repository_url && (
                  <Link
                    href={project.repository_url}
                    target="_blank"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[var(--surface-2)] hover:bg-[var(--surface-hover)] text-[var(--text)] border border-[var(--border)] hover:border-[var(--border-strong)] text-xs font-mono transition-colors"
                  >
                    <Github size={14} className="text-[var(--accent)]" /> Código-fonte
                  </Link>
                )}
              </div>
            </div>

            {stack.length > 0 && (
              <div className="md:w-56 shrink-0 space-y-2.5 p-4 rounded-2xl bg-[var(--surface-2)] border border-[var(--border)] self-start">
                <p className="font-mono text-[10px] text-[var(--accent)] uppercase tracking-widest font-semibold">
                  Stack Tecnológica
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {stack.map((t: string) => (
                    <span
                      key={t}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-lg border border-[var(--border)] text-[var(--text)] bg-[var(--surface)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Project Cover / Showcase */}
        {displayImage ? (
          <div className="relative aspect-video w-full rounded-[28px] sm:rounded-[36px] border border-[var(--border)] overflow-hidden bg-[var(--surface-2)] shadow-[var(--shadow-lg)]">
            <Image
              src={displayImage}
              alt={project.title || ""}
              fill
              className="object-cover object-top"
              priority
            />
          </div>
        ) : (
          <div
            className="aspect-video w-full rounded-[28px] sm:rounded-[36px] border border-[var(--border)] flex flex-col items-center justify-center text-center p-8 text-[var(--text)] shadow-[var(--shadow)]"
            style={{ background: "var(--card-gradient)" }}
          >
            <FolderGit2 className="w-16 h-16 text-[var(--accent)] opacity-60 mb-3" />
            <h2 className="font-display font-bold text-2xl text-[var(--text)]">
              {project.title}
            </h2>
            <p className="text-xs font-mono text-[var(--accent)] mt-1">
              Documentação e Arquitetura do Projeto
            </p>
          </div>
        )}

        {/* Content Article */}
        {project.content || project.description ? (
          <div
            className="rounded-[28px] sm:rounded-[36px] border border-[var(--border)] overflow-hidden text-[var(--text)] shadow-[var(--shadow)]"
            style={{ background: "var(--card-gradient)" }}
          >
            <div className="px-6 py-4 border-b border-[var(--border)] bg-[var(--surface-2)] flex items-center gap-2">
              <Layers className="w-4 h-4 text-[var(--accent)]" />
              <p className="font-mono text-xs text-[var(--accent)] uppercase tracking-widest font-semibold">
                Detalhamento & Decisões de Engenharia
              </p>
            </div>
            {project.content ? (
              <article
                className="p-6 sm:p-10 prose dark:prose-invert max-w-none"
                style={{ color: "var(--text-muted)" }}
                dangerouslySetInnerHTML={{ __html: project.content }}
              />
            ) : (
              <div className="p-6 sm:p-10 text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                <p>{project.description}</p>
              </div>
            )}
          </div>
        ) : (
          <div
            className="rounded-[28px] border border-[var(--border)] p-8 text-center text-[var(--text-muted)] shadow-[var(--shadow)]"
            style={{ background: "var(--card-gradient)" }}
          >
            <p className="text-sm font-mono">
              Detalhamento arquitetural completo em desenvolvimento.
            </p>
          </div>
        )}
      </main>

      <footer className="border-t border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between text-xs font-mono">
          <Link
            href="/"
            className="flex items-center gap-2 text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
          >
            <ArrowLeft size={12} className="text-[var(--accent)]" /> Voltar ao portfólio
          </Link>
          <p>© {new Date().getFullYear()} · Luís Felipe Chiqueto</p>
        </div>
      </footer>
    </div>
  );
}
