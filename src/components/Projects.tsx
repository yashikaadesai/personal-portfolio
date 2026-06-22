"use client";

import { useEffect, useRef, useState } from "react";

const projects = [
  {
    title: "Ludus Seating Chart Engine",
    description:
      "An embeddable, SVG-based interactive seating chart engine for live event ticketing. Features drag-and-drop seat placement, curved sections, and real-time conflict-free seat locking via Redis.",
    stack: ["TypeScript", "React", "SVG", "Redis"],
    highlight: "Amazon Sigma Award — Best Overall Project",
    link: "#",
    featured: true,
  },
  {
    title: "AI HR Assistant",
    description:
      "RAG-powered HR assistant using ChromaDB vector embeddings and the Claude API, deployed as a Flask microservice. Reduced HR query resolution time by 80% and is in active use at Deque Systems.",
    stack: ["Python", "Flask", "ChromaDB", "Claude API"],
    link: "#",
    featured: true,
  },
  {
    title: "AI Project Monitoring Dashboard",
    description:
      "Integrated Salesforce + Mavenlink APIs via OAuth2 to surface real-time project analytics and automated status tracking for accessibility consultants. Enhanced project visibility by 65%+.",
    stack: ["Python", "OAuth2", "Salesforce API", "WCAG"],
    link: "#",
    featured: false,
  },
  {
    title: "Cron Job Manager",
    description:
      "A Bash-based utility to streamline cron job management with human-readable descriptions, backup/restore, and execution history tracking. Abstracts crontab complexity with robust logging.",
    stack: ["Bash", "Shell", "Linux"],
    link: "#",
    featured: false,
  },
  {
    title: "Microservices Web App",
    description:
      "Containerized microservices application using Docker, demonstrating modular design, service isolation, deployment automation, and cloud-ready development patterns.",
    stack: ["Docker", "Microservices", "Linux", "Google Cloud"],
    link: "#",
    featured: false,
  },
];

export default function Projects() {
  const [hovered, setHovered] = useState<number | null>(null);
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
    <section id="projects">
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
            things I&apos;ve built
          </h2>
        </div>

        {/* featured */}
        <div className="space-y-16 mb-24">
          {projects
            .filter((p) => p.featured)
            .map((p, i) => (
              <div
                key={p.title}
                ref={(el) => addRef(el as HTMLDivElement, i + 1)}
                className="group relative p-8 md:p-10 transition-all duration-300"
                style={{
                  border: "1px solid var(--navy-border)",
                  opacity: 0,
                  transform: "translateY(32px)",
                  transition: `opacity 0.7s ease ${i * 0.1 + 0.1}s, transform 0.7s ease ${i * 0.1 + 0.1}s, border-color 0.2s ease`,
                  borderColor:
                    hovered === i ? "rgba(255,238,140,0.4)" : "var(--navy-border)",
                  backgroundColor:
                    hovered === i ? "rgba(255,238,140,0.02)" : "transparent",
                }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
              >
                {p.highlight && (
                  <p
                    className="font-mono text-xs mb-5"
                    style={{ color: "var(--yellow)", opacity: 0.8 }}
                  >
                    ★ {p.highlight}
                  </p>
                )}
                <div className="flex justify-between items-start flex-wrap gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-4" style={{ color: "var(--white)" }}>
                      {p.title}
                    </h3>
                    <p className="text-sm leading-loose max-w-xl" style={{ color: "var(--muted)" }}>
                      {p.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-6">
                      {p.stack.map((t) => (
                        <span
                          key={t}
                          className="font-mono text-xs px-2 py-1"
                          style={{
                            color: "var(--yellow)",
                            border: "1px solid rgba(255,238,140,0.2)",
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* other projects grid */}
        <h3
          ref={(el) => addRef(el as HTMLDivElement, 10)}
          className="font-mono text-sm mb-10 text-center"
          style={{
            color: "var(--muted)",
            opacity: 0,
            transform: "translateY(20px)",
            transition: "opacity 0.6s ease 0.2s, transform 0.6s ease 0.2s",
          }}
        >
          other things i&apos;ve built
        </h3>

        <div className="grid md:grid-cols-3 gap-10">
          {projects
            .filter((p) => !p.featured)
            .map((p, i) => (
              <div
                key={p.title}
                ref={(el) => addRef(el as HTMLDivElement, i + 20)}
                className="p-7 flex flex-col justify-between h-full transition-all duration-200"
                style={{
                  border: "1px solid var(--navy-border)",
                  opacity: 0,
                  transform: "translateY(32px)",
                  transition: `opacity 0.7s ease ${i * 0.1 + 0.2}s, transform 0.7s ease ${i * 0.1 + 0.2}s`,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "rgba(255,238,140,0.3)";
                  (e.currentTarget as HTMLElement).style.transform =
                    "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "var(--navy-border)";
                  (e.currentTarget as HTMLElement).style.transform =
                    "translateY(0)";
                }}
              >
                <div>
                  <div className="flex justify-between items-center mb-5">
                    <span style={{ color: "var(--yellow)", fontSize: "1.4rem" }}>
                      ⌘
                    </span>
                    <a href={p.link} style={{ color: "var(--muted)" }}>
                      ↗
                    </a>
                  </div>
                  <h4 className="font-semibold text-base mb-3" style={{ color: "var(--white)" }}>
                    {p.title}
                  </h4>
                  <p className="text-sm leading-loose" style={{ color: "var(--muted)" }}>
                    {p.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 mt-6">
                  {p.stack.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-xs"
                      style={{ color: "var(--muted)" }}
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
