"use client";

import { useEffect, useState } from "react";

/* Màn mở đầu: một tấm chiếu cói trải kín màn hình, giữa có logo; sau đó chiếu cuộn tròn dần lên trên,
   để lộ trang và thanh điều hướng. Chỉ chạy khi mở trang lần đầu (tải lại trang), không chạy khi chuyển trang trong web.
   Bấm vào chiếu để bỏ qua. */

const THOI_GIAN = 2700; // ms: giữ 1,1s + cuộn 1,5s + dư

export default function ManChieu() {
  const [hien, setHien] = useState(true);
  const [boQua, setBoQua] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const giam = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (giam || !root.classList.contains("co-man-chieu")) {
      root.style.setProperty("--mo", "0s");
      setHien(false);
      return;
    }
    const t = window.setTimeout(() => {
      setHien(false);
      root.classList.remove("co-man-chieu");
      root.style.setProperty("--mo", "0s");
    }, boQua ? 700 : THOI_GIAN);
    return () => window.clearTimeout(t);
  }, [boQua]);

  if (!hien) return null;

  return (
    <div
      className={`man-chieu fixed inset-0 z-[200] ${boQua ? "bo-qua" : ""}`}
      aria-hidden
      onClick={() => setBoQua(true)}
    >
      <div className="chieu-mat absolute inset-0">
        <div className="mat-coi absolute inset-0" />
        {/* hai dải hoa văn đỏ của chiếu hoa */}
        <div className="dai-chieu absolute inset-x-0 top-[9%]" />
        <div className="dai-chieu absolute inset-x-0 bottom-[9%]" />
        <div className="mep-chieu absolute inset-y-0 left-0" />
        <div className="mep-chieu absolute inset-y-0 right-0" />
        <div className="noi-dung-chieu absolute inset-0 flex flex-col items-center justify-center gap-5 px-4 text-center">
          <span className="relative block size-[140px] sm:size-[170px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/sanh/vong-logo.png" alt="" className="absolute inset-0 size-full" />
            <span className="absolute left-[12.57%] top-[18.45%] h-[66.86%] w-[71.75%] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/sanh/logo-mat.png" alt="" className="absolute left-[-72.46%] top-0 h-full w-[246.67%] max-w-none" />
            </span>
          </span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/chung/chu-thuong-hieu.png" alt="" className="h-[80px] w-auto sm:h-[100px]" />
          <p className="font-thu-phap text-[26px] font-bold leading-none text-[#7a1a10] sm:text-[32px]">
            “Từ sân khấu truyền thống đến không gian số”
          </p>
        </div>
      </div>
      <div className="ong-cuon absolute inset-x-0 bottom-0 h-[64px]" />
    </div>
  );
}
