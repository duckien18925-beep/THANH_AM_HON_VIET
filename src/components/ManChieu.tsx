"use client";

import { useEffect, useState } from "react";

/* Màn mở đầu: một tấm chiếu cói đỏ (chiếu hoa Nga Sơn) trải kín màn hình: viền đỏ to, chỉ kem chạy giữa viền
   có hoa văn kem, bốn góc hoa văn đỏ, giữa là logo. Sau đó chiếu cuộn tròn dần lên trên, để lộ trang.
   Chỉ chạy khi mở/tải lại trang, không chạy khi chuyển trang trong web. Bấm vào chiếu để bỏ qua.
   (Không dùng chữ Hỷ ở giữa như chiếu cưới – theo quy tắc của nhóm không dùng chữ Hán.) */

const THOI_GIAN = 2700; // ms: giữ 1,1s + cuộn 1,5s + dư

function GocChieu({ className }: { className: string }) {
  // hoa văn góc dạng bậc thang (vẽ bằng nét vuông, không dùng chữ)
  return (
    <svg viewBox="0 0 120 120" className={`goc-chieu absolute ${className}`} aria-hidden>
      <path
        d="M0 0H120V22H22V120H0Z M34 34H86V50H50V86H34Z M62 62H78V78H62Z"
        fill="#c3172b"
        fillRule="evenodd"
      />
    </svg>
  );
}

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
    <div className={`man-chieu fixed inset-0 z-[200] ${boQua ? "bo-qua" : ""}`} aria-hidden onClick={() => setBoQua(true)}>
      <div className="chieu-mat absolute inset-0">
        {/* lòng chiếu cói màu rơm */}
        <div className="mat-coi absolute inset-0" />
        {/* viền đỏ to quanh chiếu */}
        <div className="vien-chieu absolute inset-0" />
        {/* chỉ kem chạy giữa viền đỏ, có hoa văn kem nối dọc theo */}
        <div className="chi-kem absolute" />
        <div className="hoa-van-vien tren absolute" />
        <div className="hoa-van-vien duoi absolute" />
        <div className="hoa-van-vien trai absolute" />
        <div className="hoa-van-vien phai absolute" />
        {/* chỉ đỏ mảnh viền lòng chiếu */}
        <div className="chi-do absolute" />
        <GocChieu className="g-tl" />
        <GocChieu className="g-tr" />
        <GocChieu className="g-bl" />
        <GocChieu className="g-br" />

        <div className="noi-dung-chieu absolute inset-0 flex flex-col items-center justify-center gap-4 px-4 text-center">
          <span className="relative block size-[130px] rounded-full shadow-[0_0_0_10px_rgba(195,23,43,0.9),0_0_0_14px_#f3e2b8,0_0_0_19px_rgba(195,23,43,0.9)] sm:size-[160px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/sanh/vong-logo.png" alt="" className="absolute inset-0 size-full" />
            <span className="absolute left-[12.57%] top-[18.45%] h-[66.86%] w-[71.75%] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/sanh/logo-mat.png" alt="" className="absolute left-[-72.46%] top-0 h-full w-[246.67%] max-w-none" />
            </span>
          </span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/chung/chu-thuong-hieu.png" alt="" className="mt-4 h-[70px] w-auto sm:h-[92px]" />
          <p className="font-thu-phap text-[24px] font-bold leading-none text-[#8c1007] sm:text-[30px]">
            “Từ sân khấu truyền thống đến không gian số”
          </p>
        </div>
      </div>
      <div className="ong-cuon absolute inset-x-0 bottom-0 h-[64px]" />
    </div>
  );
}
