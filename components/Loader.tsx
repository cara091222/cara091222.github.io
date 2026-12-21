"use client";

import { useEffect, useRef, useState } from "react";
import ScrollAnimation from "./ScrollAnimation";

const BLUE = "var(--color-bg)";
const FONT = "var(Arial)"; 

export default function Loader() {
  const [done, setDone] = useState(false);
  const hole = useRef<HTMLDivElement>(null);
  const first = useRef<HTMLSpanElement>(null);
  const last = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const h = hole.current;
    const a = first.current;
    const b = last.current;
    if (!h || !a || !b) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setDone(true));
      return () => cancelAnimationFrame(id);
    }

    const total = 2800;
    const opt: KeyframeAnimationOptions = { duration: total, fill: "both" };
    const ease = "cubic-bezier(.76,0,.24,1)";

    // 名字：逐字浮現
    const letters = [...a.children, ...b.children].map((el, i) =>
      el.animate(
        [
          { opacity: 0, transform: "translateY(.4em)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 500, delay: i * 70, fill: "both", easing: "ease-out" },
      ),
    );

    // 名字：停在中央，再往左上、右下分開
    const move = (el: Element, from: string, to: string) =>
      el.animate(
        [
          { transform: from, opacity: 1, offset: 0 },
          { transform: from, opacity: 1, offset: 0.4, easing: ease },
          { transform: to, opacity: 1, offset: 0.82 },
          { transform: to, opacity: 0, offset: 1 },
        ],
        opt,
      );

    const moves = [
      move(a, "translate(calc(-100% - .2em), -50%)", "translate(-45vw, -44vh)"),
      move(b, "translate(.2em, -50%)", "translate(calc(45vw - 100%), calc(44vh - 100%))"),
    ];

    // 中央窗口：打開後露出主視覺
    const open = h.animate(
      [
        { width: "0px", height: "0px", borderRadius: "200px", offset: 0 },
        { width: "0px", height: "0px", borderRadius: "200px", offset: 0.45, easing: ease },
        { width: "100vw", height: "100dvh", borderRadius: "0px", offset: 1 },
      ],
      opt,
    );
    open.onfinish = () => setDone(true);

    return () => [...letters, ...moves, open].forEach((x) => x.cancel());
  }, []);

  if (done) return <ScrollAnimation />;

  const word = (text: string, ref: React.RefObject<HTMLSpanElement | null>) => (
    <span
      ref={ref}
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        display: "flex",
        color: "#1F55DE",
        fontWeight: "bold",
        letterSpacing: "-10.88px",
        fontFamily: FONT,
        fontSize: "clamp(48px, 9vw, 128px)",
        lineHeight: 1,
      }}
    >
      {[...text].map((c, i) => (
        <span key={i} style={{ display: "inline-block", opacity: 0 }}>
          {c}
        </span>
      ))}
    </span>
  );

  return (
    <div aria-hidden="true" style={{ position: "fixed", inset: 0, zIndex: 9999, overflow: "hidden" }}>
      {/* 用超大陰影當藍色背景，中間就是透明窗口 */}
      <div
        ref={hole}
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 0,
          height: 0,
          transform: "translate(-50%, -50%)",
          boxShadow: `0 0 0 200vmax ${BLUE}`,
        }}
      />
      {word("CARA", first)}
      {word("LIN", last)}
    </div>
  );
}
