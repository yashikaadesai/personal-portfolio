"use client";

import dynamic from "next/dynamic";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

const LaptopScene = dynamic(() => import("./LaptopScene"), { ssr: false });

export default function Hero() {
  return (
    <section
      className="relative min-h-screen overflow-hidden"
      style={{ backgroundColor: "var(--bg)" }}
    >
      {/* grid bg */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          opacity: 0.5,
          maskImage: "radial-gradient(ellipse at 30% 40%, black 0%, transparent 75%)",
        }}
      />

      <div className="section w-full min-h-screen flex items-center pt-20 pb-16">
        <div className="w-full flex flex-col lg:flex-row items-center gap-12 lg:gap-0">

          {/* ── TEXT ── */}
          <div className="flex-1 flex flex-col gap-8">

            {/* label */}
            <div className="flex items-center gap-3">
              <div style={{ width: "28px", height: "1px", backgroundColor: "var(--muted)", opacity: 0.6 }} />
              <p
                className="font-mono"
                style={{
                  fontSize: "0.65rem",
                  letterSpacing: "0.2em",
                  color: "var(--muted)",
                  textTransform: "uppercase",
                }}
              >
                software engineer · ludus
              </p>
            </div>

            {/* name */}
            <div style={{ lineHeight: 0.92 }}>
              {/* outlined first name */}
              <div
                style={{
                  fontSize: "clamp(3.8rem, 7.5vw, 6.5rem)",
                  fontWeight: 900,
                  letterSpacing: "-0.03em",
                  color: "transparent",
                  WebkitTextStroke: "2px var(--text)",
                }}
              >
                Yashika
              </div>
              {/* solid last name */}
              <div
                style={{
                  fontSize: "clamp(3.8rem, 7.5vw, 6.5rem)",
                  fontWeight: 900,
                  letterSpacing: "-0.03em",
                  color: "var(--text)",
                }}
              >
                Desai
              </div>
            </div>

            {/* description */}
            <p
              style={{
                fontSize: "1rem",
                color: "var(--muted)",
                lineHeight: 1.9,
                maxWidth: "420px",
              }}
            >
              I modernize a live ticketing platform from the inside, moving{" "}
              <span className="mark">legacy PHP</span>{" "}
              into{" "}
              <span className="mark">Laravel &amp; Livewire</span>{" "}
              one flow at a
              time, while the tickets keep selling.
            </p>

            {/* social icons */}
            <div className="flex items-center gap-6">
              {[
                { label: "GitHub",   href: "https://github.com/yashikaadesai",       icon: <FaGithub size={20} />     },
                { label: "LinkedIn", href: "https://linkedin.com/in/yashikadesai",    icon: <FaLinkedinIn size={20} /> },
                { label: "Email",    href: "mailto:desaiyashika14@gmail.com",          icon: <HiOutlineMail size={22} /> },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="transition-all duration-200"
                  style={{ color: "var(--muted)" }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.color = "var(--text)";
                    el.style.transform = "translateY(-3px)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.color = "var(--muted)";
                    el.style.transform = "translateY(0)";
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* ── LAPTOP ── */}
          <div className="flex-1 w-full" style={{ minHeight: "480px" }}>
            <LaptopScene />
          </div>

        </div>
      </div>

      {/* scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ color: "var(--muted)" }}
      >
        <span className="font-mono text-xs tracking-widest">scroll</span>
        <div
          className="w-px h-12"
          style={{
            background: "linear-gradient(to bottom, var(--muted), transparent)",
            animation: "pulse 2s ease-in-out infinite",
          }}
        />
      </div>
    </section>
  );
}
