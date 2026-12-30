"use client";

import { useEffect, useRef } from "react";
import KeyValueList, { type KeyValueRow } from "./KeyValueList";

const rows: KeyValueRow[] = [
  { label: "school", value: "Michigan State University, College of Engineering" },
  { label: "graduated", value: "May 2026" },
  { label: "degree", value: "B.S. Computer Science Engineering" },
  {
    label: "minors",
    value: "Computational Mathematics, German",
    note: "apparently I like being confused in different languages",
  },
  { label: "honors", value: "Dean's List, Presidential Scholar" },
  {
    label: "involved",
    value: (
      <>
        Senior Standards Board Head, Women in Computing (WIC), Phi Sigma Rho
        <br />
        Marketing Director, Software Engineering and Computing Society (SECS)
      </>
    ),
  },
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
          <h2 className="section-title">Where I studied</h2>
        </div>

        <div
          ref={bodyRef}
          style={{
            opacity: 0,
            transform: "translateY(28px)",
            transition: "opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s",
          }}
        >
          <div style={{ maxWidth: "860px" }}>
            <KeyValueList rows={rows} />
          </div>
        </div>

      </div>
    </section>
  );
}
