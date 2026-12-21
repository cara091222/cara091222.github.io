import type { Metadata } from "next";
import styles from "./page.module.scss";
import {
  ComponentDesc,
  ComponentBtn,
  Portrait,
  WorkSection,
} from "@/components";
import Image from "next/image";

export const metadata: Metadata = {
  title: "首頁",
};

export default function HomePage() {
  return (
    <main>
      <div className="container-share">
        <ComponentDesc left="about me" right="VOL. 02" />
        <div className={styles.heroSection}>
          <div className={styles.heroSectionWrap}>
            <div className={`${styles.content} animation__el fadeLeft delay__750`}>
              <p className={`en-sm ${styles.desc}`}>DESIGNER × DEVELOPER </p>
              <h2 className={styles.title}>Cara Lin.</h2>
              <h3 className={`zh-md ${styles.subtitle}`}>
                林佳慧，網頁設計與前端開發。<br></br>
                從介面設計到上線，把細節做完整。
              </h3>
              <ComponentBtn
                label="查看作品"
                href="/portfolio"
                className={styles.heroBtn}
              />
            </div>
            <div className={styles.portrait}>
              <Portrait />
            </div>
            <div className={`${styles.caseWrap} animation__el fadeRight delay__350`}>
              <a href="" className={styles.case}>
                <ComponentDesc
                  left="FEATURED CASE"
                  right="01"
                  className={styles.caseDesc}
                />
                <div className={styles.caseImg}>
                  <Image
                    src="/images/home/cover.png"
                    alt="林佳慧的照片"
                    fill
                    priority
                  />
                </div>
                <div className={styles.caseTitle}>
                  國泰人壽新住民金融網頁
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="11"
                    height="11"
                    viewBox="0 0 11 11"
                    fill="none"
                  >
                    <path
                      d="M0.5 10.5L10.5 0.5M3 0.5H10.5V8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      stroke="#1F55DE"
                    />
                  </svg>
                </div>
              </a>
            </div>
          </div>
        </div>
        <div className={styles.scrollBar}>
          <p className={`en-sm ${styles.left}`}>01 / CARA LIN</p>
          <p className={`en-sm ${styles.center}`}>
            向下探索
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="8"
              height="11"
              viewBox="0 0 8 11"
              fill="none"
            >
              <path
                d="M4 0.5V10.5M7.5 6.75L4 10.5L0.5 6.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="white"
              />
            </svg>
          </p>
          <p className={`en-sm ${styles.right}`}>DESIGN IN DETAIL</p>
        </div>
        <WorkSection />
      </div>
    </main>
  );
}
