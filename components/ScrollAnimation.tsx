"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollAnimation() {
    const pathname = usePathname();

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                requestAnimationFrame(() => {
                    requestAnimationFrame(() => entry.target.classList.add("in"));
                });
                observer.unobserve(entry.target); // 只播一次
            });
        });
        document.querySelectorAll(".animation__el").forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, [pathname]); // 換頁時重新抓元素

    return null;
}