"use client";

import Link from "next/link";
import { useRef } from "react";
import { TRANG_PHUC, anhTrangPhuc } from "@/data/trang-phuc";

/* Tủ áo (Figma 3061:69924): thanh treo vàng + 7 thẻ vòm treo trên móc, kéo ngang được (chuột kéo, lăn, vuốt). */

export default function TuAo() {
  const ray = useRef<HTMLDivElement>(null);
  const keo = useRef<{ x: number; trai: number; daKeo: boolean } | null>(null);

  const xuong = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ray.current) return;
    keo.current = { x: e.clientX, trai: ray.current.scrollLeft, daKeo: false };
  };
  const di = (e: React.PointerEvent) => {
    const k = keo.current;
    if (!k || !ray.current) return;
    const dx = e.clientX - k.x;
    if (Math.abs(dx) > 5) k.daKeo = true;
    ray.current.scrollLeft = k.trai - dx;
  };
  const len = () => {
    setTimeout(() => (keo.current = null), 0);
  };
  const truot = (huong: 1 | -1) => ray.current?.scrollBy({ left: huong * 604, behavior: "smooth" });

  return (
    <div className="relative">
      <span
        aria-hidden
        className="absolute inset-x-0 top-[12px] h-[6px] rounded-[3px] shadow-[0_4px_10px_rgba(0,0,0,0.3)]"
        style={{ background: "linear-gradient(90deg, #b78c41 0%, #fff0a7 50%, #e9ad49 100%)" }}
      />
      <div
        ref={ray}
        onPointerDown={xuong}
        onPointerMove={di}
        onPointerUp={len}
        onPointerLeave={len}
        onClickCapture={(e) => {
          if (keo.current?.daKeo) e.preventDefault();
        }}
        className="ray-tu-ao relative -mx-4 -mb-[38px] -mt-[4px] flex gap-[22px] overflow-x-auto px-5 pb-[56px] pt-[34px] sm:-mx-[26px] sm:px-[30px]"
      >
        {TRANG_PHUC.map((t, i) => (
          <div key={t.slug} {...(i < 4 ? { "data-hien": "to" } : {})} style={{ ["--tre" as string]: i }} className="shrink-0">
            <Link
              href={`/trang-phuc/${t.slug}`}
              draggable={false}
              className="the-tu-ao relative block w-[280px] rounded-t-[142px] rounded-b-[22px] p-[2px]"
              style={{ background: "linear-gradient(180deg, #fff0a7 0%, #e9ad49 30%, #8a5a22 62%, #e9ad49 100%)" }}
            >
              <span aria-hidden className="moc-treo absolute left-[139px] top-[-30px] h-[30px] w-[2px] bg-vang" />
              <span
                className="flex flex-col items-center overflow-hidden rounded-t-[140px] rounded-b-[20px] px-[10px] pb-[20px] pt-[10px]"
                style={{ background: "linear-gradient(180deg, #7a140b 0%, #4a0603 55%, #2b0402 100%)" }}
              >
                <span className="relative block h-[348px] w-[256px]">
                  <span className="khung-anh absolute left-0 top-0 block h-[320px] w-[256px] overflow-hidden rounded-t-[128px] rounded-b-[10px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={anhTrangPhuc(i)} alt={t.ten} draggable={false} loading={i < 4 ? "eager" : "lazy"} className="absolute inset-0 size-full object-cover" />
                    <span className="absolute inset-x-0 top-[170px] h-[150px]" style={{ background: "linear-gradient(180deg, rgba(43,4,2,0) 0%, rgba(43,4,2,0.75) 100%)" }} />
                    <span className="absolute left-[6px] top-[6px] h-[308px] w-[244px] rounded-t-[122px] rounded-b-[6px] border border-[rgba(255,240,167,0.7)]" />
                  </span>
                  <span
                    className="huy-hieu absolute left-[100px] top-[292px] flex size-[56px] items-center justify-center rounded-[28px] font-serif text-[21px] font-bold text-son shadow-[0_0_0_4px_#4a0603,0_0_0_5px_rgba(239,199,103,0.6),0_8px_16px_rgba(0,0,0,0.45)]"
                    style={{ background: "linear-gradient(90deg, #b78c41 0%, #fff0a7 50%, #e9ad49 100%)" }}
                  >
                    {t.so}
                  </span>
                </span>
                <span className="flex w-full flex-col items-center gap-[12px] px-[8px] pt-[12px]">
                  <span className="w-[240px] text-center font-serif text-[23px] font-bold leading-[1.2] text-nhat">{t.ten}</span>
                  <span className="flex flex-wrap justify-center gap-[6px]">
                    {t.tuKhoa.map((k) => (
                      <span key={k} className="rounded-[999px] border border-[rgba(239,199,103,0.45)] bg-[rgba(239,199,103,0.12)] px-[10px] py-[4px] text-[12.5px] leading-[normal] text-nhat">
                        {k}
                      </span>
                    ))}
                  </span>
                  <span className="nut-xem rounded-[999px] border border-[rgba(239,199,103,0.7)] px-[18px] py-[9px] text-[14px] font-semibold leading-[normal] text-vang">
                    Xem chi tiết →
                  </span>
                </span>
              </span>
            </Link>
          </div>
        ))}
      </div>
      {/* hai nút kéo nằm đè ở hai mép tủ, không làm lệch bố cục Figma */}
      <button type="button" aria-label="Kéo sang trái" onClick={() => truot(-1)} className="nut-keo absolute left-[-22px] top-[220px] hidden size-[44px] items-center justify-center rounded-full border-[1.5px] border-vang bg-tram text-[18px] font-semibold text-vang sm:flex">
        ←
      </button>
      <button type="button" aria-label="Kéo sang phải" onClick={() => truot(1)} className="nut-keo absolute right-[-22px] top-[220px] hidden size-[44px] items-center justify-center rounded-full border-[1.5px] border-vang bg-tram text-[18px] font-semibold text-vang sm:flex">
        →
      </button>
    </div>
  );
}
