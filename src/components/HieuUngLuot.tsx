"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/* Hiện dần khi lướt tới: mọi phần tử có thuộc tính data-hien sẽ mờ → rõ và trồi lên nhẹ.
   Thứ tự trễ đặt bằng biến --tre (0, 1, 2…), mỗi bậc 90ms. */
export default function HieuUngLuot() {
  const path = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("co-hieu-ung");
    const ds = Array.from(document.querySelectorAll<HTMLElement>("[data-hien]:not(.da-hien)"));
    if (!("IntersectionObserver" in window)) {
      ds.forEach((el) => el.classList.add("da-hien"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("da-hien");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -5% 0px", threshold: 0.08 },
    );
    ds.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [path]);

  return null;
}
