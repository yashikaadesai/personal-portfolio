"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

const LaptopScene = dynamic(() => import("./LaptopScene"), { ssr: false });

const roles = ["Software Engineer", "Full-Stack Developer", "Builder of Things"];

export default function Hero() {
  const roleRef = useRef<HTMLSpanElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timeout: ReturnType<typeof setTimeout>;

    const type = () => {
      const current = roles[roleIndex];
      const el = roleRef.current;
      if (!el) return;

      if (!deleting) {
        el.textContent = current.slice(0, charIndex + 1);
        charIndex++;
        if (charIndex === current.length) {
          deleting = true;
          timeout = setTimeout(type, 1800);
          return;
        }
      } else {
        el.textContent = current.slice(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          timeout = setTimeout(type, 300);
          return;
        }
      }
      timeout = setTimeout(type, deleting ? 45 : 80);
    };

    timeout = setTimeout(type, 600);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const el = cursorRef.current;
    if (!el) return;
    let visible = true;
    const id = setInterval(() => {
      visible = !visible;
      el.style.opacity = visible ? "1" : "0";
    }, 530);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ backgroundColor: "var(--navy)" }}
    >
      {/* background grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,238,140,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,238,140,0.025) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* radial glow */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(255,238,140,0.07) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="section w-full flex flex-col lg:flex-row items-center gap-12 pt-24">
        {/* text */}
        <div className="flex-1 space-y-6">
          <h1
            className="font-bold leading-none"
            style={{
              fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
              color: "var(--white)",
              letterSpacing: "-0.02em",
            }}
          >
            Yashika
            <br />
            <span style={{ color: "var(--yellow)" }}>Desai</span>
          </h1>

          <h2
            className="font-mono text-lg md:text-xl"
            style={{ color: "var(--muted)", minHeight: "2rem" }}
          >
            <span ref={roleRef} />
            <span ref={cursorRef} style={{ color: "var(--yellow)" }}>
              _
            </span>
          </h2>

          <p
            className="text-base md:text-lg leading-relaxed max-w-md"
            style={{ color: "var(--muted)" }}
          >
            Recently graduated from{" "}
            <span style={{ color: "var(--white)" }}>Michigan State</span>,
            currently building things at{" "}
            <span style={{ color: "var(--yellow)" }}>Ludus</span>. I like
            making software that feels{" "}
            <span style={{ color: "var(--white)" }}>alive</span>.
          </p>

          {/* social links with real icons */}
          <div className="flex items-center gap-5 pt-2">
            {[
              {
                label: "GitHub",
                href: "https://github.com",
                icon: <FaGithub size={18} />,
              },
              {
                label: "LinkedIn",
                href: "https://linkedin.com",
                icon: <FaLinkedinIn size={18} />,
              },
              {
                label: "Email",
                href: "mailto:desaiyashika14@gmail.com",
                icon: <HiOutlineMail size={20} />,
              },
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
                  el.style.transform = "translateY(-2px)";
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

        {/* 3D laptop */}
        <div className="flex-1 w-full" style={{ minHeight: "420px" }}>
          <LaptopScene />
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
