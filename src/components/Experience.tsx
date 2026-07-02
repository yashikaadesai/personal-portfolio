"use client";

import { useEffect, useRef, useState } from "react";

const jobs = [
  {
    company: "Ludus",
    index: "01",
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
    index: "02",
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

function FlipCard({ job }: { job: typeof jobs[0] }) {
  const [flipped, setFlipped] = useState(false);
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (flipped) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setGlare({ x, y, opacity: 0.14 });
  };

  const handleMouseLeave = () => {
    setGlare((g) => ({ ...g, opacity: 0 }));
    setFlipped(false);
  };

  return (
    <div
      ref={cardRef}
      style={{ perspective: "1400px", height: "460px" }}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          transformStyle: "preserve-3d",
          transition: "transform 0.75s cubic-bezier(0.23, 1, 0.32, 1)",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* ── FRONT ── */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            background: "linear-gradient(145deg, var(--navy-light) 0%, var(--navy) 100%)",
            border: "1px solid rgba(255,238,140,0.18)",
            borderRadius: "16px",
            padding: "2.5rem",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            overflow: "hidden",
          }}
        >
          {/* decorative index */}
          <div
            style={{
              position: "absolute",
              top: "-0.5rem",
              right: "1.5rem",
              fontSize: "9rem",
              fontWeight: 900,
              lineHeight: 1,
              color: "var(--yellow)",
              opacity: 0.04,
              fontFamily: "'Times New Roman', Times, serif",
              userSelect: "none",
              pointerEvents: "none",
            }}
          >
            {job.index}
          </div>

          {/* glare layer */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "16px",
              pointerEvents: "none",
              background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,238,140,${glare.opacity}) 0%, transparent 60%)`,
              transition: "background 0.1s ease",
            }}
          />

          {/* top: index + hint */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span
              style={{
                fontFamily: "var(--font-mono, monospace)",
                fontSize: "0.7rem",
                color: "var(--yellow)",
                opacity: 0.7,
                letterSpacing: "0.12em",
              }}
            >
              {job.index}
            </span>
            <span
              style={{
                fontFamily: "var(--font-mono, monospace)",
                fontSize: "0.65rem",
                color: "var(--muted)",
                opacity: 0.5,
              }}
            >
              hover to flip →
            </span>
          </div>

          {/* main content */}
          <div>
            <h3
              style={{
                fontSize: "clamp(2rem, 4vw, 2.8rem)",
                fontWeight: 800,
                color: "var(--white)",
                lineHeight: 1.05,
                marginBottom: "1rem",
                letterSpacing: "-0.02em",
              }}
            >
              {job.company}
            </h3>
            <p
              style={{
                fontFamily: "var(--font-mono, monospace)",
                fontSize: "0.75rem",
                color: "var(--yellow)",
                marginBottom: "0.3rem",
              }}
            >
              {job.role}
            </p>
            <p
              style={{
                fontFamily: "var(--font-mono, monospace)",
                fontSize: "0.7rem",
                color: "var(--muted)",
              }}
            >
              {job.period}
            </p>
          </div>

          {/* stack */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
            {job.stack.map((t) => (
              <span
                key={t}
                style={{
                  fontFamily: "var(--font-mono, monospace)",
                  fontSize: "0.65rem",
                  padding: "0.25rem 0.65rem",
                  border: "1px solid rgba(255,238,140,0.22)",
                  color: "var(--yellow)",
                  borderRadius: "4px",
                  backgroundColor: "rgba(255,238,140,0.05)",
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* ── BACK ── */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            background: "linear-gradient(145deg, rgba(255,238,140,0.06) 0%, var(--navy-light) 100%)",
            border: "1px solid rgba(255,238,140,0.35)",
            borderRadius: "16px",
            padding: "2.5rem",
            display: "flex",
            flexDirection: "column",
            gap: "1.25rem",
            overflow: "hidden",
          }}
        >
          {/* top bar */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
            <p
              style={{
                fontFamily: "var(--font-mono, monospace)",
                fontSize: "0.7rem",
                color: "var(--yellow)",
                opacity: 0.7,
              }}
            >
              {job.company.toUpperCase()}
            </p>
            <div
              style={{
                width: "28px",
                height: "1px",
                backgroundColor: "rgba(255,238,140,0.3)",
              }}
            />
          </div>

          {/* bullets */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: "1.25rem" }}>
            {job.bullets.map((b, i) => (
              <div key={i} style={{ display: "flex", gap: "0.85rem" }}>
                <span
                  style={{
                    color: "var(--yellow)",
                    fontSize: "0.65rem",
                    marginTop: "0.35rem",
                    flexShrink: 0,
                  }}
                >
                  ▹
                </span>
                <p
                  style={{
                    fontSize: "0.82rem",
                    lineHeight: 1.75,
                    color: "var(--muted)",
                  }}
                >
                  {b}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  const headingRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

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
    if (gridRef.current) observer.observe(gridRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" style={{ backgroundColor: "var(--navy-mid)" }}>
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
            experience
          </h2>
        </div>

        <div
          ref={gridRef}
          className="grid md:grid-cols-2 gap-8"
          style={{
            opacity: 0,
            transform: "translateY(32px)",
            transition: "opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s",
          }}
        >
          {jobs.map((job) => (
            <FlipCard key={job.company} job={job} />
          ))}
        </div>

      </div>
    </section>
  );
}
