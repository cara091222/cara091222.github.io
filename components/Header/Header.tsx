'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Header.module.scss';
import { ComponentBtn } from '@/components';

const NAV_ITEMS = [
  { label: '首頁', href: '/' },
  { label: '關於我', href: '/about' },
  {
    label: '作品集',
    href: '/works',
    children: [
      { label: '平面設計', href: '/works/graphic-design' },
      { label: 'UI / UX', href: '/works/ui-ux' },
      { label: '網頁前端', href: '/works/web-design' },
    ],
  },
];

const HIDE_AFTER = 100; // 捲超過這個距離才開始允許隱藏
const THRESHOLD = 8; // 捲動量太小就忽略，避免抖動

export function Header() {
  const pathname = usePathname();
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [hidden, setHidden] = useState(false); // 往下滑 → true
  const [scrolled, setScrolled] = useState(false); // 離開頁面頂端 → true

  // 記錄「在哪一頁打開了選單」，換頁後 open 自然變成 false
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const closeMenu = () => setOpenPath(null);

  // Smart Sticky：往下滑隱藏、往上滑出現
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = Math.max(window.scrollY, 0); // iOS 橡皮筋效果可能是負值
      const diff = y - lastY;

      setScrolled(y > 10);

      if (y <= HIDE_AFTER) {
        setHidden(false);
        lastY = y;
      } else if (Math.abs(diff) >= THRESHOLD) {
        setHidden(diff > 0); // 往下 → 隱藏，往上 → 顯示
        lastY = y;
      }
      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    update(); // 重新整理時若已在頁面中間，先同步狀態
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // 手機選單打開時，鎖住背景捲動
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  const activeIndex = NAV_ITEMS.findIndex((item) => isActive(item.href));

  // hover 時底色跟著游標，沒有 hover 就停在 active
  const pillIndex = hoverIndex ?? activeIndex;

  return (
    // wrapper 用來佔位：header 是 fixed，不佔空間，不加的話內容會被蓋住
    <div className={styles.wrapper}>
      <header
        className={[
          styles.header,
          scrolled ? styles.scrolled : '',
          hidden && !open ? styles.hidden : '',
        ]
          .filter(Boolean)
          .join(' ')}
        onFocusCapture={() => setHidden(false)} // 鍵盤 Tab 到 header 時要顯示出來
      >
        <div className="container-share">
          <nav>
            <Link href="/" className={styles.logo} onClick={closeMenu}>
              CARA
            </Link>

            {/* 漢堡按鈕：只在手機版顯示 */}
            <button
              type="button"
              className={`${styles.burger} ${open ? styles.open : ''}`}
              aria-label={open ? '關閉選單' : '開啟選單'}
              aria-expanded={open}
              onClick={() => setOpenPath(open ? null : pathname)}
            >
              <span />
              <span />
              <span />
            </button>

            <div className={`${styles.menu} ${open ? styles.open : ''}`}>
              <ul
                className={`${styles.navList} ${pillIndex === -1 ? styles.noActive : ''}`}
                style={{ '--index': Math.max(pillIndex, 0) } as CSSProperties}
                onMouseLeave={() => setHoverIndex(null)}
                onBlur={() => setHoverIndex(null)}
              >
                {NAV_ITEMS.map((item, index) => (
                  <li
                    key={item.href}
                    className={`zh-sm ${styles.navItem} ${isActive(item.href) ? styles.active : ''}`}
                    onMouseEnter={() => setHoverIndex(index)}
                    onFocus={() => setHoverIndex(index)}
                  >
                    <Link href={item.href} onClick={closeMenu}>
                      {item.label}
                    </Link>

                    {item.children && (
                      <ul className={styles.subMenu}>
                        {item.children.map((child) => (
                          <li key={child.href} className="zh-sm">
                            <Link href={child.href} onClick={closeMenu}>
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
              <ComponentBtn
                label="聯絡我"
                href="/"
                className={styles.headerBtn}
              />
            </div>
          </nav>
        </div>
      </header>
    </div>
  );
}