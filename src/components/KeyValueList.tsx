import type { ReactNode } from "react";

// "key: value" rows in the same voice as the changelog's `stack:` lines.
// A note renders as a trailing // comment.
export type KeyValueRow = { label: string; value: ReactNode; note?: string };

export default function KeyValueList({ rows }: { rows: KeyValueRow[] }) {
  return (
    <dl className="kv-list" style={{ fontSize: "0.88rem", lineHeight: 1.75 }}>
      {rows.map((r) => (
        <div key={r.label} className="contents">
          <dt style={{ color: "var(--muted)" }}>{r.label}:</dt>
          <dd style={{ color: "var(--text)", margin: 0 }}>
            {r.value}
            {r.note && (
              <span style={{ color: "var(--muted)", opacity: 0.8 }}>
                {"  "}
                <span aria-hidden>{"// "}</span>
                {r.note}
              </span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
