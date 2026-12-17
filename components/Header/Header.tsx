'use client';

import { useState, type CSSProperties } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Header.module.scss';
import { ComponentBtn } from "@/components";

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

export function Header() {
  const pathname = usePathname();
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  // 記錄「在哪一頁打開了選單」，換頁後 open 自然變成 false，不需要 useEffect
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const closeMenu = () => setOpenPath(null);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  const activeIndex = NAV_ITEMS.findIndex((item) => isActive(item.href));

  // hover 時底色跟著游標，沒有 hover 就停在 active
  const pillIndex = hoverIndex ?? activeIndex;

  return (
    <header className={styles.header}>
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
            <ComponentBtn label="聯絡我" href="/" className={styles.headerBtn} />
          </div>
        </nav>
      </div>
    </header>
  );
}