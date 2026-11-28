"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/* Các hiệu ứng chạy theo thao tác của người xem:
   1. data-hien        → hiện dần khi lướt tới (kiểu: "" trồi lên, "trai", "phai", "to", "man" màn vén)
   2. data-dem         → con số đếm tăng dần khi hiện ra
   3. data-thi-sai="k" → trôi chậm theo lướt (thị sai), k = mức trôi
   4. thẻ có lớp .den-roi hoặc các thẻ chính → vầng sáng vàng đi theo con trỏ chuột */

const THE_DEN_ROI = ".den-roi, .the-gia-tri, .the-son-mai, .the-giay, .the-am-thanh, .the-nhan-vat, .the-moc, .chang";

function demSo(el: HTMLElement) {
  const goc = el.dataset.dem || el.textContent || "";
  const m = goc.match(/^(\D*)(\d+)(.*)$/);
  if (!m) return;
  const [, truoc, so, sau] = m;
  const dich = parseInt(so, 10);
  const bd = performance.now();
  const dai = 1200;
  const buoc = (t: number) => {
    const p = Math.min(1, (t - bd) / dai);
    const e = 1 - Math.pow(1 - p, 3);
    el.textContent = `${truoc}${Math.round(dich * e)}${sau}`;
    if (p < 1) requestAnimationFrame(buoc);
  };
  requestAnimationFrame(buoc);
}

export default function HieuUngLuot() {
  const path = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("co-hieu-ung");
    const giam = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* 1 + 2. hiện dần, đếm số */
    const ds = Array.from(document.querySelectorAll<HTMLElement>("[data-hien]:not(.da-hien)"));
    const dem = Array.from(document.querySelectorAll<HTMLElement>("[data-dem]"));
    if (!giam)
      dem.forEach((el) => {
        el.textContent = (el.dataset.dem || "").replace(/\d+/, "0");
      });
    let io: IntersectionObserver | undefined;
    if (!("IntersectionObserver" in window)) {
      ds.forEach((el) => el.classList.add("da-hien"));
    } else {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            const el = e.target as HTMLElement;
            if (el.hasAttribute("data-dem")) {
              if (!giam) {
                const tre = parseFloat(getComputedStyle(root).getPropertyValue("--mo")) || 0;
                window.setTimeout(() => demSo(el), tre * 1000 + 150);
              }
            } else {
              el.classList.add("da-hien");
              if (el.dataset.hien === "man") {
                const tre = parseFloat(getComputedStyle(root).getPropertyValue("--mo")) || 0;
                window.setTimeout(() => el.classList.add("xong"), tre * 1000 + 1800);
              }
            }
            io!.unobserve(el);
          });
        },
        { rootMargin: "0px 0px -5% 0px", threshold: 0.08 },
      );
      ds.forEach((el) => io!.observe(el));
      dem.forEach((el) => io!.observe(el));
    }

    /* 3. thị sai */
    const troi = Array.from(document.querySelectorAll<HTMLElement>("[data-thi-sai]"));
    let khung = 0;
    const capNhat = () => {
      khung = 0;
      const h = window.innerHeight;
      troi.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > h + 200) return;
        const k = parseFloat(el.dataset.thiSai || "0.15");
        const gioiHan = r.height * 0.07; // không trôi quá 7% chiều cao, để không lộ mép ảnh
        const lech = Math.max(-gioiHan, Math.min(gioiHan, (r.top + r.height / 2 - h / 2) * k));
        el.style.translate = `0 ${(-lech).toFixed(1)}px`;
      });
    };
    const cuon = () => {
      if (!khung) khung = requestAnimationFrame(capNhat);
    };
    if (!giam && troi.length) {
      capNhat();
      window.addEventListener("scroll", cuon, { passive: true });
      window.addEventListener("resize", cuon);
    }

    /* 4. vầng sáng theo chuột */
    const theoChuot = (e: PointerEvent) => {
      const the = (e.target as Element | null)?.closest?.(THE_DEN_ROI) as HTMLElement | null;
      if (!the) return;
      const r = the.getBoundingClientRect();
      the.style.setProperty("--mx", `${e.clientX - r.left}px`);
      the.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", theoChuot, { passive: true });

    return () => {
      io?.disconnect();
      window.removeEventListener("scroll", cuon);
      window.removeEventListener("resize", cuon);
      document.removeEventListener("pointermove", theoChuot);
      if (khung) cancelAnimationFrame(khung);
    };
  }, [path]);

  return null;
}
