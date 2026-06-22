"use client";

import { useEffect, useRef } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

export default function Contact() {
  const headerRef = useRef<HTMLDivElement>(null);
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
      { threshold: 0.1 }
    );
    [headerRef, bodyRef].forEach(
      (r) => r.current && observer.observe(r.current)
    );
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="contact"
      style={{ backgroundColor: "var(--navy)" }}
    >
      <div className="section">
        {/* section label — centered */}
        <div
          ref={headerRef}
          className="flex items-center justify-center gap-4 mb-16"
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
            get in touch
          </h2>
        </div>

        {/* main CTA */}
        <div
          ref={bodyRef}
          className="flex flex-col items-center text-center gap-7"
          style={{
            opacity: 0,
            transform: "translateY(32px)",
            transition: "opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s",
          }}
        >
          {/* decorative at-sign */}
          <div
            className="font-mono text-8xl md:text-9xl font-bold select-none leading-none"
            style={{
              color: "var(--yellow)",
              opacity: 0.06,
              lineHeight: 1,
              marginBottom: "-2rem",
            }}
          >
            @
          </div>

          <p
            className="text-3xl md:text-5xl font-bold leading-tight"
            style={{ color: "var(--white)", letterSpacing: "-0.02em" }}
          >
            Let&apos;s build something{" "}
            <span style={{ color: "var(--yellow)" }}>together.</span>
          </p>

          <p
            className="text-base leading-relaxed max-w-md"
            style={{ color: "var(--muted)" }}
          >
            I recently graduated and am actively looking for full-time
            software engineering roles. Whether you have an opportunity, a cool
            project idea, or just want to chat — I&apos;m always happy to
            connect.
          </p>

          {/* CTA button — outlined with fill-on-hover */}
          <a
            href="mailto:desaiyashika14@gmail.com"
            className="group relative inline-flex items-center gap-3 px-8 py-4 font-mono text-sm font-bold overflow-hidden transition-all duration-300 mt-2"
            style={{
              border: "1.5px solid var(--yellow)",
              color: "var(--yellow)",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.color = "var(--navy)";
              el.style.backgroundColor = "var(--yellow)";
              el.style.transform = "translateY(-2px)";
              el.style.boxShadow = "0 12px 32px rgba(255,238,140,0.25)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.color = "var(--yellow)";
              el.style.backgroundColor = "transparent";
              el.style.transform = "translateY(0)";
              el.style.boxShadow = "none";
            }}
          >
            <HiOutlineMail size={16} />
            say hello
            <span style={{ opacity: 0.7 }}>→</span>
          </a>

          {/* social links */}
          <div className="flex items-center gap-6 mt-2">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 font-mono text-sm transition-all duration-200"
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
              <FaGithub size={18} />
              GitHub
            </a>

            <span style={{ color: "var(--navy-border)" }}>·</span>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 font-mono text-sm transition-all duration-200"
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
              <FaLinkedinIn size={18} />
              LinkedIn
            </a>

            <span style={{ color: "var(--navy-border)" }}>·</span>

            <a
              href="mailto:desaiyashika14@gmail.com"
              className="flex items-center gap-2 font-mono text-sm transition-all duration-200"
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
              <HiOutlineMail size={18} />
              Email
            </a>
          </div>
        </div>

        {/* footer */}
        <div
          className="mt-24 pt-8 text-center font-mono text-xs"
          style={{
            borderTop: "1px solid var(--navy-border)",
            color: "var(--muted)",
          }}
        >
          <p>
            designed & built by{" "}
            <span style={{ color: "var(--yellow)" }}>yashika desai</span> — 2026
          </p>
        </div>
      </div>
    </section>
  );
}
