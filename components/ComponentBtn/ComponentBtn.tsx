import Link from "next/link";
import styles from "./ComponentBtn.module.scss";

export interface ComponentBtnProps {
  label: string;
  href: string;
  className?: string;
}

export function ComponentBtn({ label, href, className = "" }: ComponentBtnProps) {
  return (
    <Link href={href} className={`${styles.componentBtn} ${className}`}>
      {label}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M0.5 15.5L15.5 0.5M4.25 0.5H15.5V11.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Link>
  );
}