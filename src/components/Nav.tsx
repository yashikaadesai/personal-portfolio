"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { HiOutlineMoon, HiOutlineSun } from "react-icons/hi";

const links = [
  { label: "about", href: "#about" },
  { label: "experience", href: "#experience" },
  { label: "projects", href: "#projects" },
  { label: "skills", href: "#skills" },
  { label: "education", href: "#education" },
  { label: "off hours", href: "#off-hours" },
  { label: "contact", href: "#contact" },
];

// the theme lives on <html data-theme>; layout.tsx sets it before first paint
const subscribeTheme = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
};
const getTheme = () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const theme = useSyncExternalStore(subscribeTheme, getTheme, () => "light");

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
  };

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div className="relative max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* logo, left */}
        <a
          href="#"
          className="font-mono text-sm relative z-10"
          style={{ color: "var(--text)" }}
        >
          yd<span style={{ color: "var(--muted)" }}>.dev</span>
        </a>

        {/* floating pill, absolutely centred */}
        <div
          className="hidden lg:block"
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            backgroundColor: scrolled
              ? "color-mix(in srgb, var(--bg) 88%, transparent)"
              : "color-mix(in srgb, var(--bg) 55%, transparent)",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
            border: "1px solid var(--border)",
            borderRadius: "9999px",
            padding: "0.45rem 1.75rem",
            transition: "background-color 0.3s ease, border-color 0.3s ease",
            boxShadow: "0 4px 24px var(--shadow)",
          }}
        >
          <ul className="flex items-center gap-7">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="font-mono text-xs whitespace-nowrap transition-colors duration-200"
                  style={{ color: "var(--muted)" }}
                  onMouseEnter={(e) =>
                    ((e.target as HTMLElement).style.color = "var(--text)")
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

        {/* theme toggle + resume, right */}
        <div className="flex items-center gap-3 relative z-10">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          className="flex items-center justify-center transition-colors duration-200"
          style={{
            width: "34px",
            height: "34px",
            borderRadius: "9999px",
            border: "1px solid var(--border-strong)",
            color: "var(--text)",
            background: "transparent",
          }}
        >
          {theme === "dark" ? <HiOutlineSun size={16} /> : <HiOutlineMoon size={16} />}
        </button>
        <a
          href="/YashikaDesai-resume-2026.pdf"
          target="_blank"
          className="font-mono text-xs px-4 py-2 transition-all duration-200"
          style={{
            border: "1px solid var(--text)",
            color: "var(--text)",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.backgroundColor =
              "var(--accent)";
            (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)";
            (e.currentTarget as HTMLElement).style.color = "var(--accent-ink)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.backgroundColor =
              "transparent";
            (e.currentTarget as HTMLElement).style.borderColor = "var(--text)";
            (e.currentTarget as HTMLElement).style.color = "var(--text)";
          }}
        >
          resume
        </a>
        </div>

      </div>
    </nav>
  );
}
