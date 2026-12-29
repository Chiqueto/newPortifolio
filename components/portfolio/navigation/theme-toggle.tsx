"use client";

import React, { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

interface ThemeToggleProps {
  variant?: "default" | "hero";
  className?: string;
}

export function ThemeToggle({ variant = "default", className = "" }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = resolvedTheme === "dark";
  const nextTheme = isDark ? "light" : "dark";

  const baseClasses =
    variant === "hero"
      ? "bg-[var(--hero-overlay-bg)] hover:bg-[var(--hero-overlay-hover)] border-[var(--hero-overlay-border)] text-[var(--hero-overlay-text)]"
      : "bg-[var(--surface-2)] hover:bg-[var(--surface-hover)] border-[var(--border)] hover:border-[var(--border-strong)] text-[var(--text)]";

  return (
    <button
      type="button"
      onClick={() => setTheme(nextTheme)}
      aria-label={mounted ? `Ativar tema ${isDark ? "claro" : "escuro"}` : "Alternar tema"}
      title={mounted ? `Mudar para tema ${isDark ? "claro" : "escuro"}` : "Alternar tema"}
      className={`group flex items-center justify-center gap-2 p-2.5 sm:px-3.5 sm:py-2.5 rounded-2xl backdrop-blur-md border transition-all duration-200 shadow-[var(--shadow)] hover:scale-105 active:scale-95 cursor-pointer ${baseClasses} ${className}`}
    >
      {mounted ? (
        isDark ? (
          <Sun size={16} className="shrink-0" />
        ) : (
          <Moon size={16} className="shrink-0" />
        )
      ) : (
        <span className="w-4 h-4 shrink-0" />
      )}
      <span className="hidden sm:inline font-mono text-[11px] font-semibold tracking-wide">
        {mounted ? (isDark ? "Claro" : "Escuro") : "Tema"}
      </span>
    </button>
  );
}
