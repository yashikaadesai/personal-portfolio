"use client";

import { useEffect, useRef } from "react";

// Counts from my ~/.zsh_history (Dec 2026), filtered to the interesting stuff.
// Only command words are shown, never arguments.
const history: { count: number; cmd: string; note?: string }[] = [
  { count: 56, cmd: "git stash pop" },
  { count: 13, cmd: "git pull --rebase origin" },
  { count: 10, cmd: "sail artisan tinker" },
  { count: 7, cmd: "sail composer phpstan" },
  { count: 4, cmd: "sail artisan horizon:terminate" },
  { count: 4, cmd: "sail artisan test" },
  { count: 2, cmd: "sail artisan migrate:fresh --seed" },
  { count: 2, cmd: "git rebase --abort", note: "it happens" },
  { count: 1, cmd: "composer test:parallel" },
  { count: 1, cmd: "colima start --cpu" },
  { count: 1, cmd: "git bisect run sail artisan test" },
  { count: 1, cmd: 'mysql -e "EXPLAIN ANALYZE <query>"' },
];

// Commands I'm learning next. Kept separate from the real history on purpose.
const nextUp: { cmd: string; note: string }[] = [
  { cmd: "git worktree add ../hotfix main", note: "fix main without stashing" },
  { cmd: "git reflog", note: "undo the undo" },
  { cmd: "parallel -j8 <cmd> ::: <inputs>", note: "do it 8 at a time" },
];

const stack: [string, string][] = [
  ["every day", "php, laravel, livewire, alpine.js, blade, tailwind, mysql, git"],
  ["comfortable", "vue, typescript, react, next.js, python, flask, redis, docker, postgres"],
  ["also used", "c, c++, java, assembly, node.js, express, fastapi, pandas, numpy, matplotlib, tkinter, chromadb, google cloud, linux"],
  ["learning", "rust, three.js"],
];

// the terminal stays dark in both themes, like a real one
const T = { bg: "#0D1422", text: "#E8EBF2", muted: "#7F8BA5", prompt: "#4FAF94", note: "#8693AD", cursor: "#F6E27F" };

function Prompt({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <span style={{ color: T.prompt }}>~</span> <span style={{ color: T.muted }}>$</span>{" "}
      <span style={{ color: T.text }}>{children}</span>
    </div>
  );
}

export default function Skills() {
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
    [headerRef, bodyRef].forEach((r) => r.current && observer.observe(r.current));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" style={{ backgroundColor: "var(--bg-alt)" }}>
      <div className="section">

        <div
          ref={headerRef}
          className="mb-16"
          style={{
            opacity: 0,
            transform: "translateY(24px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          <h2 className="section-title">Tools I reach for</h2>
        </div>

        <div
          ref={bodyRef}
          style={{
            maxWidth: "760px",
            opacity: 0,
            transform: "translateY(28px)",
            transition: "opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s",
          }}
        >
          <div
            role="figure"
            aria-label="Terminal showing my most-used commands and my stack"
            style={{
              backgroundColor: T.bg,
              color: T.muted,
              border: "1px solid var(--border)",
              borderRadius: "12px",
              overflow: "hidden",
              lineHeight: 1.8,
            }}
            className="text-[0.74rem] sm:text-[0.82rem]"
          >
            {/* window bar */}
            <div
              className="flex items-center gap-2"
              style={{ padding: "0.7rem 1rem", borderBottom: "1px solid rgba(160,180,220,0.1)" }}
            >
              {[0, 1, 2].map((i) => (
                <span key={i} style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "rgba(160,180,220,0.2)" }} />
              ))}
              <span style={{ marginLeft: "auto", marginRight: "auto", fontSize: "0.7rem", color: T.muted }}>zsh</span>
            </div>

            <div style={{ padding: "1.25rem 1.4rem 1.4rem", overflowX: "auto" }}>
              <Prompt>history | grep -E &quot;rebase|stash|artisan|phpstan|parallel|colima|bisect|EXPLAIN&quot; | sort | uniq -c | sort -rn</Prompt>
              <div style={{ margin: "0.35rem 0 1.1rem" }}>
                {history.map((h) => (
                  <div key={h.cmd} style={{ whiteSpace: "pre" }}>
                    <span style={{ color: T.muted }}>{String(h.count).padStart(6, " ")}</span>{" "}
                    <span style={{ color: T.text }}>{h.cmd}</span>
                    {h.note && <span style={{ color: T.note }}>{`    # ${h.note}`}</span>}
                  </div>
                ))}
                <div style={{ color: T.note, marginTop: "0.35rem" }}>
                  # not shown: 344 clears, and 15 attempts at typing it (cleafd, cxlear, clkwnfjkew)
                </div>
              </div>

              <Prompt>cat next-up.txt</Prompt>
              <div style={{ margin: "0.35rem 0 1.1rem" }}>
                {nextUp.map((n) => (
                  <div key={n.cmd} className="flex flex-col sm:flex-row sm:gap-4" style={{ marginBottom: "0.2rem" }}>
                    <span className="sm:min-w-[22rem] shrink-0" style={{ color: T.text }}>{n.cmd}</span>
                    <span style={{ color: T.note }}># {n.note}</span>
                  </div>
                ))}
              </div>

              <Prompt>cat stack.txt</Prompt>
              <div style={{ margin: "0.35rem 0 1.1rem" }}>
                {stack.map(([label, value]) => (
                  <div key={label} className="flex flex-col sm:flex-row sm:gap-4" style={{ marginBottom: "0.2rem" }}>
                    <span className="sm:min-w-[8.5rem] shrink-0" style={{ color: T.muted }}>{label}:</span>
                    <span style={{ color: T.text }}>{value}</span>
                  </div>
                ))}
              </div>

              <div>
                <span style={{ color: T.prompt }}>~</span> <span style={{ color: T.muted }}>$</span>{" "}
                <span className="term-cursor" style={{ backgroundColor: T.cursor }} />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
