"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ComponentDesc, ComponentTitle } from "@/components";
import styles from "./WorkSection.module.scss";
import Link from "next/link";

// 圖片、文字換成你的實際內容
const WORKS = [
  {
    title: "Web Design",
    subtitle: "前端互動與響應式介面",
    image: "/images/home/web.webp",
    href: "/works/graphic-design"
  },
  {
    title: "Graphic Design",
    subtitle: "品牌視覺與平面素材設計",
    image: "/images/home/graphic.webm",
    href: "/works/web-design"
  },
  {
    title: "UI / UX",
    subtitle: "使用者介面與體驗設計",
    image: "/images/home/uiux.webp",
    href: "/works/ui-ux"
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

function SlideVideo({ src, active }: { src: string; active: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || !active) return;

    video.currentTime = 0;
    // 等舊圖淡出（0.35 秒）再開始播
    const timer = setTimeout(() => video.play().catch(() => { }), 350);

    return () => {
      clearTimeout(timer);
      video.pause();
    };
  }, [active]);

  return <video ref={ref} src={src} muted playsInline preload="auto" />;
}

export function WorkSection() {
  // current：目前的項目；prev：正在淡出的項目
  const [{ current, prev }, setSlide] = useState<{
    current: number;
    prev: number | null;
  }>({
    current: 0,
    prev: null,
  });

  // 最後按的是哪顆按鈕
  const [activeBtn, setActiveBtn] = useState<"prev" | "next" | null>(null);

  const goTo = (index: number) => {
    const next = (index + WORKS.length) % WORKS.length; // 頭尾循環
    setSlide((s) =>
      s.current === next ? s : { current: next, prev: s.current },
    );
  };

  return (
    <div className={styles.workSection}>
      <div className="animation__el fadeUp">
        <ComponentDesc left="THE PORTFOLIO" right="(01—03)" />
      </div>
      <div className="animation__el fadeUp delay__350">
        <ComponentTitle title="Selected work." subtitle="精選作品" />
      </div>
      <div className={styles.workWrap}>
        <div className={`${styles.workTab} animation__el fadeLeft delay__750 `}>
          {WORKS.map((work, i) => (
            <div
              key={work.title}
              className={`${styles.tabItem} ${i === current ? styles.isActive : ""}`}
            >
              <button
                type="button"
                className={styles.itemWrap}
                onClick={() => {
                  setActiveBtn(null); // 點 tab 時按鈕恢復原色
                  goTo(i);
                }}
                aria-pressed={i === current}
              >
                <span className={`en-lg ${styles.title}`}>
                  {work.title}
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M0.75 30.75L30.75 0.75M8.25 0.75H30.75V23.25"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      stroke="#1F55DE"
                    />
                  </svg>
                </span>
                <span className={`zh-md ${styles.subtitle}`}>
                  {work.subtitle}
                </span>
              </button>
            </div>
          ))}

          <div className={styles.tabControls}>
            <div className={`zh-md ${styles.count}`}>
              {pad(current + 1)}
              <span> / </span>
              {pad(WORKS.length)}
            </div>
            <div className={styles.progress}>
              <span
                style={{ width: `${((current + 1) / WORKS.length) * 100}%` }}
              ></span>
            </div>
            <div className={styles.btnWrap}>
              <button
                type="button"
                className={`${styles.prevBtn} ${activeBtn === "prev" ? styles.isActive : ""}`}
                onClick={() => {
                  setActiveBtn("prev");
                  goTo(current - 1);
                }}
                aria-label="上一個作品"
              >
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                  <circle cx="20" cy="20" r="19.5" stroke="#333333" />
                  <path
                    d="M24 12L16 20L24 28"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    stroke="#333333"
                  />
                </svg>
              </button>
              <button
                type="button"
                className={`${styles.nextBtn} ${activeBtn === "next" ? styles.isActive : ""}`}
                onClick={() => {
                  setActiveBtn("next");
                  goTo(current + 1);
                }}
                aria-label="下一個作品"
              >
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                  <circle cx="20" cy="20" r="19.5" stroke="#333333" />
                  <path
                    d="M16 12L24 20L16 28"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    stroke="#333333"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
        <div className={`${styles.workPreview} animation__el fadeRight delay__750`}>
          {WORKS.map((work, i) => (
            <div
              key={work.title}
              className={[
                styles.slide,
                i === current && styles.isActive,
                i === prev && styles.isLeaving,
              ]
                .filter(Boolean)
                .join(" ")}
              aria-hidden={i !== current}
            >
              <Link
                href={work.href}
                className={styles.slideLink}
                aria-label={`查看 ${work.title} 作品`}
                tabIndex={i === current ? 0 : -1}
              >
                {work.image.endsWith(".webm") ? (
                  <SlideVideo src={work.image} active={i === current} />
                ) : (
                  <Image
                    src={work.image}
                    alt={`${work.title} 作品預覽`}
                    fill
                    sizes="(max-width: 768px) 100vw, 850px"
                  />
                )}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
