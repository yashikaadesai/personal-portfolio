"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "about", href: "#about" },
  { label: "experience", href: "#experience" },
  { label: "projects", href: "#projects" },
  { label: "skills", href: "#skills" },
  { label: "contact", href: "#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? "rgba(10,15,30,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid var(--navy-border)" : "none",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#"
          className="font-mono text-sm"
          style={{ color: "var(--yellow)" }}
        >
          yd<span style={{ color: "var(--muted)" }}>.dev</span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((l, i) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-mono text-xs transition-colors duration-200 hover:opacity-100"
                style={{ color: "var(--muted)" }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.color = "var(--yellow)")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color = "var(--muted)")
                }
              >
                <span style={{ color: "var(--yellow)", opacity: 0.6 }}>
                  0{i + 1}.{" "}
                </span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="/YashikaDesai-resume-2026.pdf"
          target="_blank"
          className="font-mono text-xs px-4 py-2 transition-all duration-200"
          style={{
            border: "1px solid var(--yellow)",
            color: "var(--yellow)",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.backgroundColor =
              "rgba(255,238,140,0.1)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.backgroundColor =
              "transparent";
          }}
        >
          resume
        </a>
      </div>
    </nav>
  );
}
