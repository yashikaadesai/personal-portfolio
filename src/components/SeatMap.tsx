"use client";

import { useEffect, useRef, useState } from "react";

// A small live seat map: curved sections fanned around a stage, coloured by price
// tier. Seats get held (accent + pulse) and then sold, the way the real engine
// locks seats in Redis.

type Seat = { id: number; x: number; y: number; rot: number; label: string; tier: number };
type Status = "sold" | "held";

const CX = 210;
const CY = 34;
const ROWS = 7;
const SEAT = 10;
const GAP = 17; // arc distance between seat centres
// front rows are the expensive ones; colours match the hobby icons
export const TIERS = [
  { price: "$120", color: "#E07FA3" },
  { price: "$80", color: "#6A8EE0" },
  { price: "$45", color: "#4FAF94" },
];
const tierForRow = (row: number) => (row < 2 ? 0 : row < 5 ? 1 : 2);

const SECTIONS: [number, number][] = [
  [25, 63],
  [71, 109],
  [117, 155],
];

// rounded so server (Node) and browser trig agree to the last digit
const round = (n: number) => Math.round(n * 100) / 100;

function buildSeats(): Seat[] {
  const seats: Seat[] = [];
  for (let row = 0; row < ROWS; row++) {
    const r = 78 + row * 24;
    const rowLetter = String.fromCharCode(65 + row);
    let n = 1;
    for (const [from, to] of SECTIONS) {
      const span = ((to - from) * Math.PI) / 180;
      const count = Math.floor((span * r) / GAP) + 1;
      for (let k = 0; k < count; k++) {
        const deg = from + ((to - from) * k) / Math.max(count - 1, 1);
        const rad = (deg * Math.PI) / 180;
        seats.push({
          id: seats.length,
          x: round(CX + r * Math.cos(rad)),
          y: round(CY + r * Math.sin(rad)),
          rot: round(deg - 90),
          label: `${rowLetter}${n++}`,
          tier: tierForRow(row),
        });
      }
    }
  }
  return seats;
}

const seats = buildSeats();

// deterministic starting state so server and client render the same thing
function initialStatus(seats: Seat[]): Map<number, Status> {
  const m = new Map<number, Status>();
  seats.forEach((s) => {
    if ((s.id * 7919) % 100 < 34) m.set(s.id, "sold");
  });
  return m;
}

export default function SeatMap() {
  const [status, setStatus] = useState(() => initialStatus(seats));
  const [heldId, setHeldId] = useState<number | null>(null);
  const statusRef = useRef(status);

  useEffect(() => {
    statusRef.current = status;
  }, [status]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timers = new Set<ReturnType<typeof setTimeout>>();
    const tick = setInterval(() => {
      const prev = statusRef.current;
      const sold = [...prev.values()].filter((v) => v === "sold").length;
      if (sold / seats.length > 0.82) {
        setHeldId(null);
        setStatus(initialStatus(seats));
        return;
      }
      const open = seats.filter((s) => !prev.has(s.id));
      const pick = open[Math.floor(Math.random() * open.length)];
      if (!pick) return;

      setStatus((p) => new Map(p).set(pick.id, "held"));
      setHeldId(pick.id);

      // the hold turns into a sale shortly after
      const t = setTimeout(() => {
        timers.delete(t);
        setStatus((p) => (p.get(pick.id) === "held" ? new Map(p).set(pick.id, "sold") : p));
      }, 1600);
      timers.add(t);
    }, 1100);

    return () => {
      clearInterval(tick);
      timers.forEach(clearTimeout);
    };
  }, []);

  const held = heldId !== null && status.get(heldId) === "held" ? seats[heldId] : null;

  return (
    <svg
      viewBox="0 0 420 272"
      role="img"
      aria-label="Animated seating chart: seats in three curved sections around a stage are held and then sold in real time"
      style={{ width: "100%", height: "auto", display: "block" }}
    >
      {/* stage */}
      <path
        d="M150 14 H270 Q274 14 274 18 V30 Q210 48 146 30 V18 Q146 14 150 14 Z"
        style={{ fill: "var(--surface)", stroke: "var(--border-strong)", strokeWidth: 1 }}
      />
      <text
        x={CX}
        y={28}
        textAnchor="middle"
        style={{ fill: "var(--muted)", fontFamily: "'Space Mono', monospace", fontSize: 8, letterSpacing: "0.2em" }}
      >
        STAGE
      </text>

      {/* seats: open = tier colour, held = accent, sold = empty outline */}
      {seats.map((s) => {
        const st = status.get(s.id);
        const tier = TIERS[s.tier].color;
        const size = st === "held" ? SEAT * 1.25 : SEAT;
        return (
          <rect
            key={s.id}
            x={s.x - size / 2}
            y={s.y - size / 2}
            width={size}
            height={size}
            rx={2.5}
            transform={`rotate(${s.rot} ${s.x} ${s.y})`}
            style={{
              fill: st === "held" ? "var(--accent)" : st === "sold" ? "transparent" : tier,
              fillOpacity: st === undefined ? 0.85 : 1,
              stroke: st === "held" ? "var(--text)" : st === "sold" ? "var(--border-strong)" : "transparent",
              strokeWidth: st === "held" ? 1.4 : 1,
              transition: "fill 0.35s ease, stroke 0.35s ease",
            }}
          />
        );
      })}

      {/* the seat someone is holding right now */}
      {held && (
        <g key={held.id} style={{ pointerEvents: "none" }}>
          <circle cx={held.x} cy={held.y} r={7} style={{ fill: "none", stroke: "var(--accent)", strokeWidth: 1.2 }}>
            <animate attributeName="r" from="7" to="16" dur="1.2s" repeatCount="indefinite" />
            <animate attributeName="opacity" from="0.9" to="0" dur="1.2s" repeatCount="indefinite" />
          </circle>
          <g transform={`translate(${Math.min(Math.max(held.x, 40), 380)} ${held.y - 18})`}>
            <rect
              x={-30}
              y={-9}
              width={60}
              height={14}
              rx={3}
              style={{ fill: "var(--text)" }}
            />
            <text
              y={1}
              textAnchor="middle"
              style={{ fill: "var(--bg)", fontFamily: "'Space Mono', monospace", fontSize: 7.5 }}
            >
              {held.label} · held
            </text>
          </g>
        </g>
      )}
    </svg>
  );
}
