"use client";

import { useEffect, useRef, useState } from "react";
import SeatMap, { TIERS } from "./SeatMap";

const featured = {
  title: "Ludus Seating Chart Engine",
  description:
    "An embeddable seating chart engine for live event ticketing, rendered as SVG at runtime. You can drag seats around and build curved sections, and Redis locks seats in real time so two people can't grab the same one.",
  stack: ["Vue", "TypeScript", "SVG", "Redis"],
  highlight: "★ Amazon Sigma Award, Best Overall Project",
};

const projects: {
  title: string;
  subtitle?: string;
  description: string;
  stack: string[];
  highlight: string | null;
}[] = [
  {
    title: "Signal & Handbook",
    subtitle: "internal tools at Deque",
    description:
      "Two AI tools I built at Deque. Signal pulls Salesforce and Mavenlink data over OAuth2 into one dashboard that shows how every project is doing, and project visibility went up 65%+. Handbook answers HR questions in plain English using ChromaDB and the Claude API, and cut resolution time by 80%. Both are WCAG compliant, so consultants using screen readers can use them end to end.",
    stack: ["Python", "Flask", "ChromaDB", "Claude API", "OAuth2"],
    highlight: null,
  },
  {
    title: "Cron Job Manager",
    description:
      "A Bash tool that makes cron less painful: plain-English job descriptions, backup and restore, and a log of what ran and when.",
    stack: ["Bash", "Shell", "Linux"],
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
            style={{ color: "var(--text)", fontFamily: "'Times New Roman', Times, serif" }}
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
          {/* featured project */}
          <article
            className="grid md:grid-cols-[1fr_1.1fr] items-center gap-10"
            style={{
              border: "1px solid var(--border)",
              borderRadius: "18px",
              backgroundColor: "var(--surface)",
              padding: "clamp(1.5rem, 3vw, 2.5rem)",
              marginBottom: "3rem",
            }}
          >
            <div>
              <span className="font-mono" style={{ fontSize: "0.72rem", color: "var(--muted)" }}>
                01 · featured
              </span>
              <h3
                style={{
                  fontSize: "clamp(1.5rem, 3vw, 2.1rem)",
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  lineHeight: 1.1,
                  color: "var(--text)",
                  margin: "0.9rem 0 0.8rem",
                }}
              >
                {featured.title}
              </h3>
              <p className="font-mono" style={{ fontSize: "0.72rem", color: "var(--text)", marginBottom: "1rem" }}>
                {featured.highlight}
              </p>
              <p style={{ fontSize: "0.92rem", lineHeight: 1.8, color: "var(--muted)", marginBottom: "1.5rem" }}>
                {featured.description}
              </p>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                {featured.stack.map((t) => (
                  <span
                    key={t}
                    className="font-mono"
                    style={{
                      fontSize: "0.65rem",
                      color: "var(--muted)",
                      padding: "0.2rem 0.55rem",
                      border: "1px solid var(--border)",
                      borderRadius: "3px",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <figure
              style={{
                backgroundColor: "var(--bg-alt)",
                border: "1px solid var(--border)",
                borderRadius: "12px",
                padding: "1.25rem 1.25rem 0.9rem",
              }}
            >
              <SeatMap />
              <figcaption
                className="font-mono flex items-center justify-center gap-5"
                style={{ fontSize: "0.6rem", color: "var(--muted)", marginTop: "0.6rem" }}
              >
                {[
                  ...TIERS.map((t) => ({ label: t.price, style: { backgroundColor: t.color } })),
                  { label: "held", style: { backgroundColor: "var(--accent)", border: "1px solid var(--text)" } },
                  { label: "sold", style: { border: "1px solid var(--border-strong)" } },
                ].map((l) => (
                  <span key={l.label} className="flex items-center gap-1.5">
                    <span style={{ width: 8, height: 8, borderRadius: 2, display: "inline-block", ...l.style }} />
                    {l.label}
                  </span>
                ))}
              </figcaption>
            </figure>
          </article>

          {/* top border */}
          <div style={{ height: "1px", backgroundColor: "var(--border)", marginBottom: 0 }} />

          {projects.map((p, i) => {
            const isActive = active === i;
            return (
              <div
                key={p.title}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                style={{
                  borderBottom: "1px solid var(--border)",
                  cursor: "default",
                  transition: "background-color 0.25s ease",
                  backgroundColor: isActive ? "var(--accent-wash)" : "transparent",
                  paddingLeft: isActive ? "4px" : "0",
                  borderLeft: isActive ? "3px solid var(--accent)" : "3px solid transparent",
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
                      color: isActive ? "var(--text)" : "var(--muted)",
                      minWidth: "1.8rem",
                      transition: "color 0.2s ease",
                    }}
                  >
                    {String(i + 2).padStart(2, "0")}
                  </span>

                  {/* title */}
                  <h3
                    style={{
                      flex: 1,
                      fontSize: "clamp(1.05rem, 2.5vw, 1.45rem)",
                      fontWeight: 700,
                      color: isActive ? "var(--text)" : "color-mix(in srgb, var(--text) 75%, transparent)",
                      transition: "color 0.2s ease",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {p.title}
                    {p.subtitle && (
                      <span
                        className="font-mono"
                        style={{ fontSize: "0.68rem", fontWeight: 400, color: "var(--muted)", marginLeft: "0.75rem", letterSpacing: 0 }}
                      >
                        {p.subtitle}
                      </span>
                    )}
                  </h3>

                  {/* stack, right side */}
                  <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", justifyContent: "flex-end" }}>
                    {p.stack.map((t) => (
                      <span
                        key={t}
                        style={{
                          fontFamily: "monospace",
                          fontSize: "0.65rem",
                          color: isActive ? "var(--text)" : "var(--muted)",
                          padding: "0.2rem 0.55rem",
                          border: `1px solid ${isActive ? "var(--border-strong)" : "var(--border)"}`,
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
                      color: isActive ? "var(--text)" : "var(--muted)",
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
                    maxHeight: isActive ? "240px" : "0px",
                    transition: "max-height 0.35s cubic-bezier(0.23, 1, 0.32, 1)",
                  }}
                >
                  <div style={{ padding: "0 1.5rem 1.75rem 4.5rem" }}>
                    {p.highlight && (
                      <p
                        style={{
                          fontFamily: "monospace",
                          fontSize: "0.7rem",
                          color: "var(--text)",
                          marginBottom: "0.6rem",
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
