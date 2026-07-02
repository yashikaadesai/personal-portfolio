"use client";

import { useEffect, useRef, useState } from "react";

const projects = [
  {
    title: "Ludus Seating Chart Engine",
    description:
      "An embeddable, SVG-based interactive seating chart engine for live event ticketing. Drag-and-drop seat placement, curved sections, and real-time conflict-free seat locking.",
    stack: ["TypeScript", "React", "SVG", "Redis"],
    highlight: "★ Amazon Sigma Award — Best Overall Project",
  },
  {
    title: "AI HR Assistant",
    description:
      "RAG-powered HR assistant using ChromaDB vector embeddings and the Claude API, deployed as a Flask microservice. Cut query resolution time by 80% — in active use at Deque Systems.",
    stack: ["Python", "Flask", "ChromaDB", "Claude API"],
    highlight: null,
  },
  {
    title: "AI Project Monitoring Dashboard",
    description:
      "Integrated Salesforce and Mavenlink APIs via OAuth2 to surface real-time project analytics and automated status tracking for accessibility consultants. Enhanced visibility by 65%+.",
    stack: ["Python", "OAuth2", "Salesforce API", "WCAG"],
    highlight: null,
  },
  {
    title: "Cron Job Manager",
    description:
      "A Bash-based utility to streamline cron job management with human-readable descriptions, backup/restore, and execution history tracking. Abstracts crontab complexity with robust logging.",
    stack: ["Bash", "Shell", "Linux"],
    highlight: null,
  },
  {
    title: "Microservices Web App",
    description:
      "Containerized microservices application using Docker, demonstrating modular design, service isolation, deployment automation, and cloud-ready development patterns.",
    stack: ["Docker", "Microservices", "Linux", "Google Cloud"],
    highlight: null,
  },
];

export default function Projects() {
  const [active, setActive] = useState<number | null>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const listRef    = useRef<HTMLDivElement>(null);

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
    if (listRef.current)    observer.observe(listRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects">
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
            style={{ color: "var(--white)", fontFamily: "'Times New Roman', Times, serif" }}
          >
            things I&apos;ve built
          </h2>
        </div>

        <div
          ref={listRef}
          style={{
            opacity: 0,
            transform: "translateY(28px)",
            transition: "opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s",
          }}
        >
          {/* top border */}
          <div style={{ height: "1px", backgroundColor: "var(--navy-border)", marginBottom: 0 }} />

          {projects.map((p, i) => {
            const isActive = active === i;
            return (
              <div
                key={p.title}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                style={{
                  borderBottom: "1px solid var(--navy-border)",
                  cursor: "default",
                  transition: "background-color 0.25s ease",
                  backgroundColor: isActive ? "rgba(255,238,140,0.03)" : "transparent",
                  paddingLeft: isActive ? "4px" : "0",
                  borderLeft: isActive ? "3px solid var(--yellow)" : "3px solid transparent",
                }}
              >
                {/* row header */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1.5rem",
                    padding: "1.5rem 1rem 1.5rem 1.5rem",
                    flexWrap: "wrap",
                  }}
                >
                  {/* index */}
                  <span
                    style={{
                      fontFamily: "monospace",
                      fontSize: "0.72rem",
                      color: "var(--yellow)",
                      opacity: isActive ? 1 : 0.4,
                      minWidth: "1.8rem",
                      transition: "opacity 0.2s ease",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  {/* title */}
                  <h3
                    style={{
                      flex: 1,
                      fontSize: "clamp(1.05rem, 2.5vw, 1.45rem)",
                      fontWeight: 700,
                      color: isActive ? "var(--white)" : "rgba(232,234,240,0.75)",
                      transition: "color 0.2s ease",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {p.title}
                  </h3>

                  {/* stack — right side */}
                  <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", justifyContent: "flex-end" }}>
                    {p.stack.map((t) => (
                      <span
                        key={t}
                        style={{
                          fontFamily: "monospace",
                          fontSize: "0.65rem",
                          color: isActive ? "var(--yellow)" : "var(--muted)",
                          padding: "0.2rem 0.55rem",
                          border: `1px solid ${isActive ? "rgba(255,238,140,0.3)" : "var(--navy-border)"}`,
                          borderRadius: "3px",
                          transition: "color 0.2s ease, border-color 0.2s ease",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* expand arrow */}
                  <span
                    style={{
                      color: isActive ? "var(--yellow)" : "var(--muted)",
                      fontSize: "1.1rem",
                      transition: "transform 0.25s ease, color 0.2s ease",
                      transform: isActive ? "rotate(90deg)" : "rotate(0deg)",
                    }}
                  >
                    →
                  </span>
                </div>

                {/* expanded description */}
                <div
                  style={{
                    overflow: "hidden",
                    maxHeight: isActive ? "160px" : "0px",
                    transition: "max-height 0.35s cubic-bezier(0.23, 1, 0.32, 1)",
                  }}
                >
                  <div style={{ padding: "0 1.5rem 1.75rem 4.5rem" }}>
                    {p.highlight && (
                      <p
                        style={{
                          fontFamily: "monospace",
                          fontSize: "0.7rem",
                          color: "var(--yellow)",
                          marginBottom: "0.6rem",
                          opacity: 0.85,
                        }}
                      >
                        {p.highlight}
                      </p>
                    )}
                    <p style={{ fontSize: "0.88rem", lineHeight: 1.8, color: "var(--muted)" }}>
                      {p.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
