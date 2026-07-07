"use client";

import { useEffect, useRef } from "react";

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const onMouseMove = (e: MouseEvent) => {
      cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    };

    const onHoverIn = () => {
      cursor.style.setProperty("--c-color", "var(--yellow)");
      cursor.style.setProperty("--c-scale", "1.6");
      cursor.style.setProperty("--c-opacity", "1");
    };

    const onHoverOut = () => {
      cursor.style.setProperty("--c-color", "rgba(255,238,140,0.75)");
      cursor.style.setProperty("--c-scale", "1");
      cursor.style.setProperty("--c-opacity", "0.75");
    };

    document.addEventListener("mousemove", onMouseMove);

    const attach = () => {
      document.querySelectorAll("a, button, [data-cursor]").forEach((el) => {
        el.removeEventListener("mouseenter", onHoverIn);
        el.removeEventListener("mouseleave", onHoverOut);
        el.addEventListener("mouseenter", onHoverIn);
        el.addEventListener("mouseleave", onHoverOut);
      });
    };
    attach();

    const observer = new MutationObserver(attach);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 z-[9999] pointer-events-none"
      style={{
        willChange: "transform",
        // CSS custom props for hover state
        ["--c-color" as string]: "rgba(255,238,140,0.75)",
        ["--c-scale" as string]: "1",
        ["--c-opacity" as string]: "0.75",
      }}
    >
      {/* horizontal arm */}
      <div style={{
        position: "absolute",
        width: "18px",
        height: "1.5px",
        backgroundColor: "var(--c-color)",
        marginLeft: "-9px",
        marginTop: "-0.75px",
        transform: "scaleX(var(--c-scale))",
        transition: "transform 0.15s ease, background-color 0.15s ease",
        boxShadow: "0 0 4px rgba(255,238,140,0.5)",
      }} />
      {/* vertical arm */}
      <div style={{
        position: "absolute",
        width: "1.5px",
        height: "18px",
        backgroundColor: "var(--c-color)",
        marginLeft: "-0.75px",
        marginTop: "-9px",
        transform: "scaleY(var(--c-scale))",
        transition: "transform 0.15s ease, background-color 0.15s ease",
        boxShadow: "0 0 4px rgba(255,238,140,0.5)",
      }} />
      {/* center dot */}
      <div style={{
        position: "absolute",
        width: "3px",
        height: "3px",
        borderRadius: "50%",
        backgroundColor: "var(--yellow)",
        marginLeft: "-1.5px",
        marginTop: "-1.5px",
      }} />
    </div>
  );
}
