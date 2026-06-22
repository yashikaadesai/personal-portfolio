"use client";

import { useEffect, useRef, useState } from "react";
import {
  SiPython, SiTypescript, SiJavascript, SiCplusplus, SiPhp,
  SiGnubash, SiHtml5, SiCss,
  SiReact, SiNextdotjs, SiNodedotjs, SiVuedotjs, SiExpress,
  SiLaravel, SiFlask, SiFastapi, SiPandas, SiNumpy,
  SiGit, SiDocker, SiRedis, SiPostgresql, SiMysql,
  SiGooglecloud, SiLinux,
} from "react-icons/si";
import { FaJava, FaDatabase } from "react-icons/fa";
import { VscTerminalBash } from "react-icons/vsc";

type SkillIcon = { icon: React.ReactNode; label: string; color: string };

const row1: SkillIcon[] = [
  { icon: <SiPython />,        label: "Python",     color: "#3776AB" },
  { icon: <SiTypescript />,    label: "TypeScript",  color: "#3178C6" },
  { icon: <SiJavascript />,    label: "JavaScript",  color: "#F7DF1E" },
  { icon: <SiCplusplus />,     label: "C++",         color: "#00599C" },
  { icon: <FaJava />,          label: "Java",        color: "#007396" },
  { icon: <SiPhp />,           label: "PHP",         color: "#8993BE" },
  { icon: <SiGnubash />,       label: "Bash",        color: "#4EAA25" },
  { icon: <SiHtml5 />,         label: "HTML5",       color: "#E34F26" },
  { icon: <SiCss />,           label: "CSS3",        color: "#1572B6" },
  { icon: <FaDatabase />,      label: "SQL",         color: "#336791" },
  { icon: <VscTerminalBash />, label: "Shell",       color: "#89E051" },
];

const row2: SkillIcon[] = [
  { icon: <SiReact />,     label: "React",    color: "#61DAFB" },
  { icon: <SiNextdotjs />, label: "Next.js",  color: "#e8eaf0" },
  { icon: <SiNodedotjs />, label: "Node.js",  color: "#339933" },
  { icon: <SiVuedotjs />,  label: "Vue.js",   color: "#4FC08D" },
  { icon: <SiExpress />,   label: "Express",  color: "#e8eaf0" },
  { icon: <SiLaravel />,   label: "Laravel",  color: "#FF2D20" },
  { icon: <SiFlask />,     label: "Flask",    color: "#e8eaf0" },
  { icon: <SiFastapi />,   label: "FastAPI",  color: "#009688" },
  { icon: <SiPandas />,    label: "Pandas",   color: "#6B40A8" },
  { icon: <SiNumpy />,     label: "NumPy",    color: "#4DABCF" },
];

const row3: SkillIcon[] = [
  { icon: <SiGit />,         label: "Git",          color: "#F05032" },
  { icon: <SiDocker />,      label: "Docker",       color: "#2496ED" },
  { icon: <SiRedis />,       label: "Redis",        color: "#DC382D" },
  { icon: <SiPostgresql />,  label: "PostgreSQL",   color: "#4169E1" },
  { icon: <SiMysql />,       label: "MySQL",        color: "#4479A1" },
  { icon: <SiGooglecloud />, label: "Google Cloud", color: "#4285F4" },
  { icon: <SiLinux />,       label: "Linux",        color: "#FCC624" },
  { icon: <FaDatabase />,    label: "ChromaDB",     color: "#E97627" },
];

type TooltipState = { visible: boolean; text: string; x: number; y: number };

function IconRow({
  items,
  reverse = false,
  speed = 30,
  onShow,
  onMove,
  onHide,
}: {
  items: SkillIcon[];
  reverse?: boolean;
  speed?: number;
  onShow: (text: string, x: number, y: number) => void;
  onMove: (x: number, y: number) => void;
  onHide: () => void;
}) {
  const doubled = [...items, ...items];
  return (
    <div
      className="overflow-hidden w-full"
      style={{
        maskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
      }}
    >
      <div
        className={reverse ? "marquee-track-reverse" : "marquee-track"}
        style={{ animationDuration: `${speed}s` }}
      >
        {doubled.map((item, i) => (
          <div
            key={`${item.label}-${i}`}
            className="shrink-0 flex items-center justify-center"
            style={{ margin: "0 32px" }}
          >
            <span
              className="text-4xl block transition-all duration-300"
              style={{ color: item.color, opacity: 0.45 }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.opacity = "1";
                el.style.transform = "scale(1.35)";
                el.style.filter = `drop-shadow(0 0 10px ${item.color}90)`;
                const rect = el.getBoundingClientRect();
                onShow(item.label, rect.left + rect.width / 2, rect.top);
              }}
              onMouseMove={(e) => onMove(e.clientX, e.clientY)}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.opacity = "0.45";
                el.style.transform = "scale(1)";
                el.style.filter = "none";
                onHide();
              }}
            >
              {item.icon}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const [tooltip, setTooltip] = useState<TooltipState>({ visible: false, text: "", x: 0, y: 0 });

  const showTooltip = (text: string, x: number, y: number) =>
    setTooltip({ visible: true, text, x, y });
  const moveTooltip = (x: number, y: number) =>
    setTooltip((t) => ({ ...t, x, y }));
  const hideTooltip = () =>
    setTooltip((t) => ({ ...t, visible: false }));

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
    <section id="skills" style={{ backgroundColor: "var(--navy-mid)" }}>
      {/* fixed tooltip */}
      {tooltip.visible && (
        <div
          className="font-mono text-xs px-3 py-1.5 pointer-events-none z-[9990]"
          style={{
            position: "fixed",
            left: tooltip.x,
            top: tooltip.y - 44,
            transform: "translateX(-50%)",
            backgroundColor: "var(--navy-light)",
            border: "1px solid rgba(255,238,140,0.35)",
            color: "var(--yellow)",
            whiteSpace: "nowrap",
            boxShadow: "0 4px 16px rgba(0,0,0,0.4)",
          }}
        >
          {tooltip.text}
        </div>
      )}

      <div className="section">
        {/* heading */}
        <div
          ref={headerRef}
          className="flex items-center gap-4 mb-16"
          style={{
            opacity: 0,
            transform: "translateY(24px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          <h2 className="text-2xl md:text-3xl font-semibold" style={{ color: "var(--white)", fontFamily: "'Times New Roman', Times, serif" }}>
            skills
          </h2>
        </div>

        {/* icon rows */}
        <div
          ref={bodyRef}
          className="space-y-16"
          style={{
            opacity: 0,
            transform: "translateY(28px)",
            transition: "opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s",
          }}
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-widest mb-8"
              style={{ color: "var(--yellow)", opacity: 0.45 }}>
              languages
            </p>
            <IconRow items={row1} speed={28} onShow={showTooltip} onMove={moveTooltip} onHide={hideTooltip} />
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-widest mb-8"
              style={{ color: "var(--yellow)", opacity: 0.45 }}>
              frameworks & libraries
            </p>
            <IconRow items={row2} reverse speed={34} onShow={showTooltip} onMove={moveTooltip} onHide={hideTooltip} />
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-widest mb-8"
              style={{ color: "var(--yellow)", opacity: 0.45 }}>
              tools & platforms
            </p>
            <IconRow items={row3} speed={25} onShow={showTooltip} onMove={moveTooltip} onHide={hideTooltip} />
          </div>
        </div>

      </div>
    </section>
  );
}
