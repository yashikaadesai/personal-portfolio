"use client";

import { useEffect, useRef } from "react";

export default function About() {
  const revealRefs = useRef<HTMLDivElement[]>([]);

  // 3D tilt refs
  const floatWrapRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const isHovering = useRef(false);

  // scroll-reveal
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
      { threshold: 0.12 }
    );
    revealRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // 3D tilt + glare
  useEffect(() => {
    const card = cardRef.current;
    const glare = glareRef.current;
    const floatWrap = floatWrapRef.current;
    if (!card || !glare || !floatWrap) return;

    const onEnter = () => {
      isHovering.current = true;
      floatWrap.style.animationPlayState = "paused";
      card.style.transition = "transform 0.08s ease";
    };

    const onMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;   // 0–1
      const y = (e.clientY - rect.top) / rect.height;    // 0–1
      const rotX = (0.5 - y) * 28;
      const rotY = (x - 0.5) * 28;
      card.style.transform = `perspective(700px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.04,1.04,1.04)`;
      glare.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,238,140,0.18) 0%, transparent 55%)`;
    };

    const onLeave = () => {
      isHovering.current = false;
      card.style.transition = "transform 0.6s cubic-bezier(0.23,1,0.32,1)";
      card.style.transform = "perspective(700px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)";
      glare.style.background = "transparent";
      setTimeout(() => {
        if (!isHovering.current && floatWrap) {
          floatWrap.style.animationPlayState = "running";
          card.style.transition = "";
        }
      }, 600);
    };

    card.addEventListener("mouseenter", onEnter);
    card.addEventListener("mousemove", onMove);
    card.addEventListener("mouseleave", onLeave);
    return () => {
      card.removeEventListener("mouseenter", onEnter);
      card.removeEventListener("mousemove", onMove);
      card.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const addRef = (el: HTMLDivElement | null, i: number) => {
    if (el) revealRefs.current[i] = el;
  };

  return (
    <section id="about">
      <div className="section">
        {/* section label */}
        <div
          ref={(el) => addRef(el as HTMLDivElement, 0)}
          className="flex items-center gap-4 mb-16"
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
            about me
          </h2>
        </div>

        <div className="grid md:grid-cols-[1fr_320px] gap-16 items-center">
          {/* text */}
          <div
            ref={(el) => addRef(el as HTMLDivElement, 1)}
            className="order-2 md:order-1"
            style={{
              opacity: 0,
              transform: "translateY(32px)",
              transition: "opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s",
            }}
          >
            <div className="space-y-6">
              <p style={{ color: "var(--muted)", lineHeight: 1.9, fontSize: "1rem" }}>
                Hey! I&apos;m Yashika — I just graduated from{" "}
                <span style={{ color: "var(--white)" }}>Michigan State</span>{" "}
                with a degree in Computer Science Engineering (and somehow also
                Computational Mathematics and German, because apparently I enjoy
                being confused in{" "}
                <span style={{ color: "var(--yellow)" }}>multiple languages</span>).
              </p>
              <p style={{ color: "var(--muted)", lineHeight: 1.9, fontSize: "1rem" }}>
                I&apos;m currently building things at{" "}
                <span style={{ color: "var(--yellow)" }}>Ludus</span> — most
                recently a full seating chart engine that ended up winning the
                Amazon Sigma Award, which was a nice surprise. Before that I was
                at{" "}
                <span style={{ color: "var(--white)" }}>Deque Systems</span>{" "}
                working on AI tools, where I learned way more about accessibility
                than I expected and genuinely started to care about it.
              </p>
            </div>

            {/* stats */}
            <div className="grid grid-cols-3 gap-6 mt-10">
              {[
                { num: "5+", label: "years coding" },
                { num: "10+", label: "tech stacks" },
                { num: "★", label: "Amazon Sigma Award" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-3xl font-bold mb-1" style={{ color: "var(--yellow)" }}>
                    {s.num}
                  </div>
                  <div className="font-mono text-xs" style={{ color: "var(--muted)" }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* photo */}
          <div
            ref={(el) => addRef(el as HTMLDivElement, 2)}
            className="order-1 md:order-2 flex justify-center"
            style={{
              opacity: 0,
              transform: "translateY(32px)",
              transition: "opacity 0.7s ease 0.25s, transform 0.7s ease 0.25s",
            }}
          >
            {/* float wrapper — handles vertical float animation */}
            <div ref={floatWrapRef} className="photo-float relative" style={{ width: "280px", height: "340px" }}>

              {/* spinning ring 1 — forward */}
              <div
                className="absolute pointer-events-none"
                style={{
                  inset: "-14px",
                  borderRadius: "30px",
                  border: "1.5px dashed rgba(255,238,140,0.22)",
                  animation: "spin-ring 14s linear infinite",
                  zIndex: 0,
                }}
              />

              {/* spinning ring 2 — reverse, slightly closer */}
              <div
                className="absolute pointer-events-none"
                style={{
                  inset: "-6px",
                  borderRadius: "24px",
                  border: "1px solid rgba(255,238,140,0.1)",
                  animation: "spin-ring-rev 9s linear infinite",
                  zIndex: 0,
                }}
              />

              {/* ambient glow */}
              <div
                className="absolute pointer-events-none"
                style={{
                  inset: "0",
                  borderRadius: "20px",
                  background: "radial-gradient(ellipse at 50% 80%, rgba(255,238,140,0.12) 0%, transparent 65%)",
                  filter: "blur(20px)",
                  transform: "scale(1.3)",
                  zIndex: 0,
                }}
              />

              {/* 3D tilt card */}
              <div
                ref={cardRef}
                className="relative z-10 w-full h-full overflow-hidden"
                style={{
                  borderRadius: "18px",
                  border: "1.5px solid rgba(255,238,140,0.2)",
                  background: "linear-gradient(160deg, var(--navy-light) 0%, var(--navy-mid) 100%)",
                  boxShadow: "0 28px 60px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,238,140,0.07)",
                  transformStyle: "preserve-3d",
                  willChange: "transform",
                }}
              >
                {/* placeholder content */}
                <div
                  className="w-full h-full flex flex-col items-center justify-center gap-4"
                >
                  <svg width="72" height="72" viewBox="0 0 80 80" fill="none" style={{ opacity: 0.2, color: "var(--white)" }}>
                    <circle cx="40" cy="28" r="18" fill="currentColor" />
                    <path d="M10 72c0-16.569 13.431-30 30-30s30 13.431 30 30" fill="currentColor" />
                  </svg>
                  <p
                    className="font-mono text-xs text-center px-6"
                    style={{ color: "var(--muted)", opacity: 0.45, lineHeight: 1.8 }}
                  >
                    your photo here
                    <br />
                    <span style={{ color: "var(--yellow)", opacity: 0.7 }}>&lt;Image&gt;</span>
                  </p>
                </div>

                {/* glare layer */}
                <div
                  ref={glareRef}
                  className="absolute inset-0 pointer-events-none transition-all duration-100"
                  style={{ borderRadius: "18px" }}
                />

                {/* top shine */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: "linear-gradient(160deg, rgba(255,238,140,0.05) 0%, transparent 40%)",
                    borderRadius: "18px",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
