"use client";

import dynamic from "next/dynamic";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

const LaptopScene = dynamic(() => import("./LaptopScene"), { ssr: false });

export default function Hero() {
  return (
    <section
      className="relative min-h-screen overflow-hidden"
      style={{ backgroundColor: "var(--navy)" }}
    >
      {/* grid bg */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,238,140,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,238,140,0.025) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "30%",
          left: "15%",
          width: "520px",
          height: "520px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,238,140,0.065) 0%, transparent 70%)",
          filter: "blur(60px)",
          transform: "translate(-50%, -50%)",
        }}
      />

      <div className="section w-full min-h-screen flex items-center pt-20 pb-16">
        <div className="w-full flex flex-col lg:flex-row items-center gap-12 lg:gap-0">

          {/* ── TEXT ── */}
          <div className="flex-1 flex flex-col gap-8">

            {/* label */}
            <div className="flex items-center gap-3">
              <div style={{ width: "28px", height: "1px", backgroundColor: "var(--yellow)", opacity: 0.5 }} />
              <p
                className="font-mono"
                style={{
                  fontSize: "0.65rem",
                  letterSpacing: "0.2em",
                  color: "var(--yellow)",
                  opacity: 0.6,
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
                  WebkitTextStroke: "2px rgba(255,238,140,0.85)",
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
                  color: "var(--white)",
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
                maxWidth: "360px",
              }}
            >
              Recently graduated from{" "}
              <span style={{ color: "var(--white)" }}>Michigan State</span>.
              {" "}Building things at{" "}
              <span style={{ color: "var(--yellow)" }}>Ludus</span>.
              {" "}I like making software that feels{" "}
              <span style={{ color: "var(--white)" }}>alive</span>.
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
                    el.style.color = "var(--yellow)";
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
            background: "linear-gradient(to bottom, var(--yellow), transparent)",
            animation: "pulse 2s ease-in-out infinite",
          }}
        />
      </div>
    </section>
  );
}
