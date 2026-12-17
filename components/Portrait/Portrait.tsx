"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import styles from "./Portrait.module.scss";

/**
 * 頭像視線互動：
 * - 游標在感應區（最近的 [data-portrait-zone]，沒有則整個視窗）內移動時，頭像看向游標方向
 * - 桌機（hover + 精準指標）會定時眨眼
 * - 游標離開感應區後視線回正
 * - 使用者開啟「減少動態效果」時，固定顯示正面
 */

const clamp = (value: number) => Math.max(-1, Math.min(1, value));
const sizes = "(max-width: 680px) 90vw, 48vw";
const frames = ["left", "right", "up", "down", "blink"] as const;
type Gaze = "front" | Exclude<(typeof frames)[number], "blink">;

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

// 原生 matchMedia 取代 motion 的 useReducedMotion，不需額外安裝套件
function useReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(REDUCED_MOTION_QUERY);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );
}

function chooseGaze(x: number, y: number, previous: Gaze): Gaze {
  const horizontal = Math.abs(x);
  const vertical = Math.abs(y);
  // 遲滯（hysteresis）：進入新方向的門檻比維持原方向高，避免邊界抖動
  const threshold = previous === "front" ? 0.34 : 0.22;
  if (Math.max(horizontal, vertical) < threshold) return "front";

  const leftOrRight = x < 0 ? "left" : "right";
  const upOrDown = y < 0 ? "up" : "down";
  if (horizontal >= threshold && previous === leftOrRight && horizontal + 0.12 >= vertical) return previous;
  if (vertical >= threshold && previous === upOrDown && vertical + 0.12 >= horizontal) return previous;
  return horizontal >= vertical ? leftOrRight : upOrDown;
}

export default function Portrait() {
  const reducedMotion = useReducedMotion();
  const panel = useRef<HTMLDivElement>(null);
  const [blinking, setBlinking] = useState(false);
  const [gaze, setGaze] = useState<Gaze>("front");
  const activeFrame = reducedMotion ? "front" : blinking ? "blink" : gaze;

  // 游標追蹤：監聽整個視窗（不受上層元素遮擋影響），
  // 方向以「頭像臉部中心」為原點計算；若有 [data-portrait-zone]，只在該區塊內作用
  useEffect(() => {
    const el = panel.current;
    if (!el || reducedMotion) return;
    const zone = el.closest<HTMLElement>("[data-portrait-zone]");

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const { clientX, clientY } = event;

      const face = el.getBoundingClientRect();
      const offscreen = face.bottom < 0 || face.top > window.innerHeight;
      if (zone) {
        const z = zone.getBoundingClientRect();
        const outside =
          clientX < z.left || clientX > z.right || clientY < z.top || clientY > z.bottom;
        if (outside || offscreen) return setGaze("front");
      } else if (offscreen) {
        return setGaze("front");
      }

      const x = clamp((clientX - (face.left + face.width / 2)) / (face.width * 0.75));
      const y = clamp((clientY - (face.top + face.height * 0.4)) / (face.height * 0.75));
      setGaze((previous) => chooseGaze(x, y, previous));
    };
    const reset = () => setGaze("front");

    window.addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("pointerleave", reset);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", reset);
    };
  }, [reducedMotion]);

  // 定時眨眼（僅桌機）
  useEffect(() => {
    if (reducedMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let timer: ReturnType<typeof setTimeout>;
    function scheduleBlink() {
      timer = setTimeout(() => {
        setBlinking(true);
        timer = setTimeout(() => {
          setBlinking(false);
          scheduleBlink();
        }, 120);
      }, 3800 + Math.random() * 1800);
    }
    scheduleBlink();
    return () => clearTimeout(timer);
  }, [reducedMotion]);

  return (
    <div className={styles.panel} ref={panel}>
      <div className={styles.grid} />
      <div className={styles.art}>
        <div
          className={styles.frames}
          role="img"
          aria-label="林佳慧的彩色 3D 風格肖像"
          data-expression={activeFrame}
        >
          {/* 正面影格：永遠渲染，作為 LCP 與預設畫面 */}
          <Image
            className={styles.front}
            src="/images/home/gaze/front.webp"
            alt=""
            fill
            sizes={sizes}
            priority
          />
          {frames.map((name) => (
            <div key={name} className={styles.expression} data-active={name === activeFrame}>
              <Image src={`/images/home/gaze/${name}.webp`} alt="" fill sizes={sizes} loading="eager" />
            </div>
          ))}
        </div>
      </div>
      <span className={styles.cross}>+</span>
      <span className={styles.index}>FIG. 01 / CARA LIN</span>
    </div>
  );
}