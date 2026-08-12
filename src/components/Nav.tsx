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
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div className="relative max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* logo — left */}
        <a
          href="#"
          className="font-mono text-sm relative z-10"
          style={{ color: "var(--yellow)" }}
        >
          yd<span style={{ color: "var(--muted)" }}>.dev</span>
        </a>

        {/* floating pill — absolutely centred */}
        <div
          className="hidden md:block"
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            backgroundColor: scrolled
              ? "rgba(10,15,30,0.88)"
              : "rgba(10,15,30,0.55)",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
            border: "1px solid rgba(255,238,140,0.14)",
            borderRadius: "9999px",
            padding: "0.45rem 1.75rem",
            transition: "background-color 0.3s ease, border-color 0.3s ease",
            boxShadow: "0 4px 24px rgba(0,0,0,0.25)",
          }}
        >
          <ul className="flex items-center gap-7">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="font-mono text-xs transition-colors duration-200"
                  style={{ color: "var(--muted)" }}
                  onMouseEnter={(e) =>
                    ((e.target as HTMLElement).style.color = "var(--yellow)")
                  }
                  onMouseLeave={(e) =>
                    ((e.target as HTMLElement).style.color = "var(--muted)")
                  }
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* resume — right */}
        <a
          href="/YashikaDesai-resume-2026.pdf"
          target="_blank"
          className="font-mono text-xs px-4 py-2 relative z-10 transition-all duration-200"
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
