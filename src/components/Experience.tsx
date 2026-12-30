"use client";

import { useEffect, useRef } from "react";

// Experience written as a changelog: newest release first.
// "+" is something shipped, "~" is something changed or migrated.
type Change = { kind: "+" | "~"; text: string };

const releases: {
  version: string;
  company: string;
  role: string;
  period: string;
  changes: Change[];
  stack: string[];
}[] = [
  {
    version: "v3.0",
    company: "Ludus",
    role: "Software Engineer",
    period: "May 2026 - now",
    changes: [
      { kind: "+", text: "shipping marketing features on a ticketing platform split across 3 repos" },
      { kind: "~", text: "migrating legacy PHP pages into the modern Laravel app, one flow at a time" },
    ],
    stack: ["PHP", "Laravel", "Livewire", "Alpine.js", "Vue", "MySQL", "Redis", "Docker"],
  },
  {
    version: "v2.0",
    company: "Ludus",
    role: "Capstone, Seating Chart Engine",
    period: "Jan - Apr 2026",
    changes: [
      { kind: "+", text: "embeddable SVG seating chart builder with curved sections and drag-and-drop" },
      { kind: "+", text: "real-time seat locks in Redis, so two people can't hold the same seat" },
      { kind: "+", text: "Amazon Sigma Award, Best Overall Project" },
    ],
    stack: ["Vue", "TypeScript", "SVG", "Redis"],
  },
  {
    version: "v1.0",
    company: "Deque Systems",
    role: "Software Development Intern",
    period: "Jun - Nov 2025",
    changes: [
      { kind: "+", text: "Signal: project health dashboard on Salesforce + Mavenlink (visibility +65%)" },
      { kind: "+", text: "Handbook: HR assistant on ChromaDB + Claude (resolution time -80%)" },
      { kind: "~", text: "made both WCAG compliant for consultants using screen readers" },
    ],
    stack: ["Python", "Flask", "ChromaDB", "Claude API", "OAuth2"],
  },
];

const KIND_COLOR = { "+": "#4FAF94", "~": "#E0874A" };

export default function Experience() {
  const headingRef = useRef<HTMLDivElement>(null);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.opacity = "1";
            (entry.target as HTMLElement).style.transform = "translateY(0)";
          }
        });
      },
      { threshold: 0.08 }
    );
    if (headingRef.current) observer.observe(headingRef.current);
    logRef.current?.querySelectorAll("[data-release]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" style={{ backgroundColor: "var(--bg-alt)" }}>
      <div className="section">

        <div
          ref={headingRef}
          className="mb-16"
          style={{
            opacity: 0,
            transform: "translateY(24px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          <h2
            className="text-2xl md:text-3xl font-semibold"
            style={{ color: "var(--text)", fontFamily: "'Times New Roman', Times, serif" }}
          >
            Experience
          </h2>
        </div>

        <div ref={logRef} className="font-mono" style={{ maxWidth: "820px" }}>
          {releases.map((r, i) => {
            const latest = i === 0;
            return (
              <div
                key={r.version}
                data-release
                style={{
                  marginBottom: i === releases.length - 1 ? 0 : "3rem",
                  opacity: 0,
                  transform: "translateY(24px)",
                  transition: `opacity 0.6s ease ${0.1 + i * 0.12}s, transform 0.6s ease ${0.1 + i * 0.12}s`,
                }}
              >
                {/* release header */}
                <div className="flex flex-wrap items-baseline" style={{ gap: "0.4rem 0.75rem", fontSize: "0.85rem" }}>
                  <span
                    style={{
                      fontSize: "0.78rem",
                      padding: "0.1rem 0.5rem",
                      borderRadius: "4px",
                      backgroundColor: latest ? "var(--accent)" : "transparent",
                      color: latest ? "var(--accent-ink)" : "var(--text)",
                      border: `1px solid ${latest ? "var(--accent)" : "var(--border-strong)"}`,
                    }}
                  >
                    {r.version}
                  </span>
                  <span style={{ color: "var(--text)", fontWeight: 700, fontSize: "1rem" }}>{r.company}</span>
                  <span style={{ color: "var(--muted)" }}>· {r.role} · {r.period}</span>
                  {latest && (
                    <span style={{ color: "var(--muted)", fontSize: "0.68rem", opacity: 0.8 }}>(latest)</span>
                  )}
                </div>

                {/* changes */}
                <div
                  style={{
                    margin: "0.9rem 0 0 0.45rem",
                    paddingLeft: "1.25rem",
                    borderLeft: "1px solid var(--border-strong)",
                  }}
                >
                  <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                    {r.changes.map((c) => (
                      <li
                        key={c.text}
                        className="flex"
                        style={{ gap: "0.7rem", fontSize: "0.85rem", lineHeight: 1.75, color: "var(--muted)" }}
                      >
                        <span aria-hidden style={{ color: KIND_COLOR[c.kind], fontWeight: 700 }}>{c.kind}</span>
                        <span>{c.text}</span>
                      </li>
                    ))}
                  </ul>
                  <p style={{ fontSize: "0.7rem", color: "var(--muted)", opacity: 0.75, marginTop: "0.75rem" }}>
                    stack: {r.stack.join(", ").toLowerCase()}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
