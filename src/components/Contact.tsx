"use client";

import { useEffect, useRef } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

const links = [
  {
    label: "EMAIL",
    text: "desaiyashika14@gmail.com",
    href: "mailto:desaiyashika14@gmail.com",
    icon: <HiOutlineMail size={20} />,
  },
  {
    label: "GITHUB",
    text: "github.com/yashikaadesai",
    href: "https://github.com/yashikaadesai",
    icon: <FaGithub size={20} />,
  },
  {
    label: "LINKEDIN",
    text: "linkedin.com/in/yashikadesai",
    href: "https://linkedin.com/in/yashikadesai",
    icon: <FaLinkedinIn size={20} />,
  },
];

export default function Contact() {
  const topRef   = useRef<HTMLDivElement>(null);
  const rowsRef  = useRef<HTMLDivElement>(null);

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
    [topRef, rowsRef].forEach((r) => r.current && observer.observe(r.current));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" style={{ backgroundColor: "var(--navy)" }}>
      <div className="section">

        {/* top block */}
        <div
          ref={topRef}
          style={{
            opacity: 0,
            transform: "translateY(28px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
            marginBottom: "4rem",
          }}
        >
          {/* section label */}
          <p
            className="font-mono"
            style={{
              fontSize: "0.7rem",
              letterSpacing: "0.18em",
              color: "var(--yellow)",
              opacity: 0.7,
              marginBottom: "1.75rem",
              textTransform: "uppercase",
            }}
          >
            get in touch
          </p>

          {/* big headline */}
          <h2
            style={{
              fontSize: "clamp(3rem, 9vw, 7.5rem)",
              fontWeight: 900,
              lineHeight: 0.92,
              letterSpacing: "-0.03em",
              color: "var(--white)",
              marginBottom: "2rem",
            }}
          >
            let&apos;s work
            <br />
            <span style={{ color: "var(--yellow)" }}>together.</span>
          </h2>

          <p
            style={{
              fontSize: "1rem",
              lineHeight: 1.75,
              color: "var(--muted)",
              maxWidth: "440px",
            }}
          >
            I recently graduated and start full-time at{" "}
            <span style={{ color: "var(--white)" }}>Ludus</span>{" "}
            in August. Whether it&apos;s a project, a collaboration, or just a
            conversation — I&apos;m always happy to connect.
          </p>
        </div>

        {/* contact link rows */}
        <div
          ref={rowsRef}
          style={{
            opacity: 0,
            transform: "translateY(28px)",
            transition: "opacity 0.7s ease 0.15s, transform 0.7s ease 0.15s",
          }}
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "1rem",
                padding: "1.6rem 0",
                borderTop: "1px solid var(--navy-border)",
                color: "var(--muted)",
                textDecoration: "none",
                transition: "background-color 0.22s ease, color 0.22s ease, padding 0.22s ease",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.backgroundColor = "var(--yellow)";
                el.style.color = "var(--navy)";
                el.style.padding = "1.6rem 1.25rem";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.backgroundColor = "transparent";
                el.style.color = "var(--muted)";
                el.style.padding = "1.6rem 0";
              }}
            >
              {/* left: label + text */}
              <div style={{ display: "flex", alignItems: "center", gap: "1.25rem" }}>
                <span style={{ opacity: 0.5, flexShrink: 0 }}>{link.icon}</span>
                <div>
                  <p
                    className="font-mono"
                    style={{
                      fontSize: "0.6rem",
                      letterSpacing: "0.15em",
                      opacity: 0.55,
                      marginBottom: "0.2rem",
                    }}
                  >
                    {link.label}
                  </p>
                  <p
                    style={{
                      fontSize: "clamp(0.9rem, 2.2vw, 1.25rem)",
                      fontWeight: 700,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {link.text}
                  </p>
                </div>
              </div>

              {/* right: arrow */}
              <span
                style={{
                  fontSize: "1.5rem",
                  fontWeight: 300,
                  flexShrink: 0,
                  transition: "transform 0.2s ease",
                }}
              >
                ↗
              </span>
            </a>
          ))}

          {/* closing border */}
          <div style={{ height: "1px", backgroundColor: "var(--navy-border)" }} />
        </div>

        {/* footer */}
        <div
          className="font-mono"
          style={{
            marginTop: "5rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "0.5rem",
            fontSize: "0.7rem",
            color: "var(--muted)",
            opacity: 0.5,
          }}
        >
          <span>designed & built by yashika desai</span>
          <span>© 2026</span>
        </div>

      </div>
    </section>
  );
}
