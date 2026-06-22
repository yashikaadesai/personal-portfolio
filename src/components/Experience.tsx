"use client";

import { useEffect, useRef } from "react";

const jobs = [
  {
    company: "Ludus",
    role: "Software Engineer Intern",
    period: "Jan 2026 – Present",
    bullets: [
      "Building and iterating on the live seating chart engine — SVG-based interactive builder with drag-and-drop seat placements and curved seating sections",
      "Designed a data-driven architecture where SVG is rendered at runtime, making the engine embeddable across any ticketing platform",
      "Won the Amazon Sigma Award for Best Overall Project (capstone phase)",
    ],
    stack: ["SVG", "TypeScript", "React", "Redis"],
  },
  {
    company: "Deque Systems",
    role: "Software Development Intern",
    period: "June 2025 – Nov 2025",
    bullets: [
      "Built an AI monitoring tool integrating Salesforce and Mavenlink APIs via OAuth2 — enhanced project visibility by 65%+ with real-time analytics and automated status tracking",
      "Developed an HR assistant using ChromaDB vector embeddings and the Claude API, cutting query resolution time by 80% — currently in active use by the Deque team",
      "Ensured WCAG compliance on both tools so accessibility consultants using screen readers could navigate the dashboard end to end",
    ],
    stack: ["Python", "Flask", "ChromaDB", "Claude API", "OAuth2", "WCAG"],
  },
];

export default function Experience() {
  const itemsRef = useRef<HTMLDivElement[]>([]);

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
      { threshold: 0.1 }
    );
    itemsRef.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const addRef = (el: HTMLDivElement | null, i: number) => {
    if (el) itemsRef.current[i] = el;
  };

  return (
    <section id="experience" style={{ backgroundColor: "var(--navy-mid)" }}>
      <div className="section">
        <div
          ref={(el) => addRef(el as HTMLDivElement, 0)}
          className="flex items-center gap-4 mb-12"
          style={{
            opacity: 0,
            transform: "translateY(24px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          <h2 className="text-2xl md:text-3xl font-semibold" style={{ color: "var(--white)", fontFamily: "'Times New Roman', Times, serif" }}>
            experience
          </h2>
        </div>

        <div className="space-y-20">
          {jobs.map((job, idx) => (
            <div
              key={job.company}
              ref={(el) => addRef(el as HTMLDivElement, idx + 1)}
              style={{
                opacity: 0,
                transform: "translateY(32px)",
                transition: `opacity 0.7s ease ${idx * 0.15}s, transform 0.7s ease ${idx * 0.15}s`,
                borderLeft: "2px solid var(--navy-border)",
                paddingLeft: "2rem",
              }}
            >
              <h3 className="text-lg font-semibold" style={{ color: "var(--white)" }}>
                {job.role}{" "}
                <span style={{ color: "var(--yellow)" }}>@ {job.company}</span>
              </h3>
              <p className="font-mono text-sm mt-2 mb-8" style={{ color: "var(--muted)" }}>
                {job.period}
              </p>

              <ul className="space-y-3">
                {job.bullets.map((b, i) => (
                  <li key={i} className="flex gap-3 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                    <span className="mt-1.5 shrink-0" style={{ color: "var(--yellow)" }}>▹</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mt-6">
                {job.stack.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-xs px-2 py-1"
                    style={{
                      color: "var(--yellow)",
                      border: "1px solid rgba(255,238,140,0.2)",
                      backgroundColor: "rgba(255,238,140,0.04)",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
