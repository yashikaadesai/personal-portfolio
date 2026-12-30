"use client";

import { useEffect, useRef } from "react";
import { GiBallerinaShoes } from "react-icons/gi";
import { PiGuitar, PiBookOpenText, PiCoffee } from "react-icons/pi";
import { MdSelfImprovement } from "react-icons/md";

const hobbies = [
  {
    icon: <GiBallerinaShoes />,
    color: "#E07FA3",
    title: "Ballet",
    tag: "learning",
    text: "Took it up recently. It's a lot harder than it looks, and I love it.",
  },
  {
    icon: <PiGuitar />,
    color: "#E0874A",
    title: "Acoustic guitar",
    tag: "learning",
    text: "Learning one song at a time. My fingertips are still getting used to it.",
  },
  {
    icon: <MdSelfImprovement />,
    color: "#4FAF94",
    title: "Pilates",
    tag: "learning",
    text: "Helps balance out all the hours I spend at a desk.",
  },
  {
    icon: <PiBookOpenText />,
    color: "#6A8EE0",
    title: "Reading",
    tag: "always",
    text: "I usually have a book going, and a couple more lined up.",
  },
  {
    icon: <PiCoffee />,
    color: "#B07A52",
    title: "Café hopping",
    tag: "always",
    text: "Always on the lookout for a new café to read or work from.",
  },
];

export default function OffHours() {
  const headingRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const outroRef = useRef<HTMLParagraphElement>(null);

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
    [headingRef, gridRef, outroRef].forEach((r) => r.current && observer.observe(r.current));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="off-hours" style={{ backgroundColor: "var(--bg-alt)" }}>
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
            when I&apos;m not coding
          </h2>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
          style={{
            opacity: 0,
            transform: "translateY(28px)",
            transition: "opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s",
          }}
        >
          {hobbies.map((h) => (
            <div
              key={h.title}
              className="flex flex-col"
              style={{
                backgroundColor: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "14px",
                padding: "1.5rem",
                gap: "0.9rem",
                transition: "transform 0.25s ease, border-color 0.25s ease",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.transform = "translateY(-4px)";
                el.style.borderColor = "var(--border-strong)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.transform = "translateY(0)";
                el.style.borderColor = "var(--border)";
              }}
            >
              <div className="flex items-center justify-between">
                <span
                  className="flex items-center justify-center"
                  style={{
                    width: "42px",
                    height: "42px",
                    borderRadius: "12px",
                    fontSize: "1.4rem",
                    color: h.color,
                    backgroundColor: `color-mix(in srgb, ${h.color} 14%, transparent)`,
                  }}
                >
                  {h.icon}
                </span>
                <span
                  className="font-mono"
                  style={{
                    fontSize: "0.6rem",
                    letterSpacing: "0.08em",
                    color: "var(--muted)",
                    border: "1px solid var(--border)",
                    borderRadius: "9999px",
                    padding: "0.15rem 0.55rem",
                  }}
                >
                  {h.tag}
                </span>
              </div>
              <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--text)" }}>{h.title}</h3>
              <p style={{ fontSize: "0.82rem", lineHeight: 1.65, color: "var(--muted)" }}>{h.text}</p>
            </div>
          ))}
        </div>

        {/* closing line for the personal side of the site */}
        <p
          ref={outroRef}
          style={{
            marginTop: "3.5rem",
            maxWidth: "620px",
            fontSize: "1rem",
            lineHeight: 1.8,
            color: "var(--muted)",
            opacity: 0,
            transform: "translateY(20px)",
            transition: "opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s",
          }}
        >
          There&apos;s obviously more to my life than what I feel comfortable
          sharing here, but that&apos;s the gist of my background and interests.
          At the end of the day, I&apos;m just a{" "}
          <span className="mark">Real Human Bean</span> who enjoys doing Real
          Human Things.
        </p>

      </div>
    </section>
  );
}
