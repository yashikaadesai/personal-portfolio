"use client";

import { useEffect, useRef } from "react";

const details = [
  { label: "degree", value: "B.S. Computer Science Engineering", note: null },
  {
    label: "minors",
    value: "Computational Mathematics & German",
    note: "apparently I like being confused in different languages",
  },
  { label: "honors", value: "Dean's List, Presidential Scholar", note: null },
];

const involvement = [
  { role: "Senior Standards Board Head", org: "Women in Computing (WIC), Phi Sigma Rho" },
  { role: "Marketing Director", org: "Software Engineering and Computing Society (SECS)" },
];

export default function Education() {
  const headingRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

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
    [headingRef, bodyRef].forEach((r) => r.current && observer.observe(r.current));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="education" style={{ backgroundColor: "var(--bg)" }}>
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
            Education
          </h2>
        </div>

        <div
          ref={bodyRef}
          style={{
            opacity: 0,
            transform: "translateY(28px)",
            transition: "opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s",
          }}
        >
          {/* school + date */}
          <div
            className="flex flex-wrap items-end justify-between gap-4"
            style={{ paddingBottom: "2rem", borderBottom: "1px solid var(--border)" }}
          >
            <div>
              <h3
                style={{
                  fontSize: "clamp(1.6rem, 4vw, 2.6rem)",
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  lineHeight: 1.05,
                  color: "var(--text)",
                  marginBottom: "0.6rem",
                }}
              >
                Michigan State University
              </h3>
              <p className="font-mono" style={{ fontSize: "0.72rem", color: "var(--muted)" }}>
                College of Engineering · East Lansing, MI
              </p>
            </div>
            <p className="font-mono" style={{ fontSize: "0.72rem", color: "var(--muted)" }}>
              May 2026
            </p>
          </div>

          {/* degree / minors / honors */}
          <div className="grid md:grid-cols-3 gap-10" style={{ padding: "2.25rem 0" }}>
            {details.map((d) => (
              <div key={d.label}>
                <p
                  className="font-mono uppercase"
                  style={{ fontSize: "0.62rem", letterSpacing: "0.15em", color: "var(--muted)", marginBottom: "0.6rem" }}
                >
                  {d.label}
                </p>
                <p style={{ fontSize: "1rem", fontWeight: 600, color: "var(--text)", lineHeight: 1.5 }}>
                  {d.value}
                </p>
                {d.note && (
                  <p style={{ fontSize: "0.82rem", color: "var(--muted)", marginTop: "0.4rem", lineHeight: 1.6 }}>
                    ({d.note})
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* involvement */}
          <div style={{ borderTop: "1px solid var(--border)", paddingTop: "2rem" }}>
            <p
              className="font-mono uppercase"
              style={{ fontSize: "0.62rem", letterSpacing: "0.15em", color: "var(--muted)", marginBottom: "1rem" }}
            >
              involvement
            </p>
            <div className="space-y-3">
              {involvement.map((i) => (
                <p key={i.role} style={{ fontSize: "0.92rem", color: "var(--muted)", lineHeight: 1.6 }}>
                  <span style={{ color: "var(--text)", fontWeight: 600 }}>{i.role}</span>
                  {" · "}
                  {i.org}
                </p>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
